import { useRef, useState } from 'react';
import {
  ACCEPTED_UPLOAD_EXTENSIONS,
  ACCEPTED_UPLOAD_MIME_TYPES,
  DOC_SHARE_OPTIONS,
  MAX_UPLOAD_FILES,
  MAX_UPLOAD_SIZE_BYTES,
  validateStep4,
} from '../../../data/nominationWizardData';
import {
  apiDeleteDocument,
  apiUploadDocuments,
} from '../../../utils/portalApi';
import { NeedHelpSidebar } from '../NeedHelpSidebar';

function formatBytes(bytes) {
  if (!bytes || bytes < 1024) return `${bytes || 0} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function Step4Documents({
  formData,
  onChangeField,
  onSaveDraft,
  onBack,
  onContinue,
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadFeedback, setUploadFeedback] = useState('');
  const [errors, setErrors] = useState({});
  const [draftNotice, setDraftNotice] = useState('');
  const [copiedSubject, setCopiedSubject] = useState(false);
  const fileInputRef = useRef(null);

  const files = formData.doc_files || [];
  const shareMethods = formData.doc_share_method || [];
  const emailSubjectLine = `Awards 2027 Nomination | ${
    formData.draftEntryId || 'BGM27-DRAFT'
  }`;

  const processIncomingFiles = async (fileList) => {
    setUploadFeedback('');
    setDraftNotice('');
    const incoming = Array.from(fileList || []);
    if (incoming.length === 0) return;

    const validToUpload = [];
    const rejected = [];
    const remainingSlots = MAX_UPLOAD_FILES - files.length;

    for (const file of incoming) {
      if (validToUpload.length >= remainingSlots) {
        rejected.push(`${file.name}: maximum ${MAX_UPLOAD_FILES} files allowed.`);
        continue;
      }
      const hasValidMime = ACCEPTED_UPLOAD_MIME_TYPES.has(file.type);
      const lowerName = file.name.toLowerCase();
      const hasValidExt = ACCEPTED_UPLOAD_EXTENSIONS.some((ext) =>
        lowerName.endsWith(ext)
      );
      if (!hasValidMime || !hasValidExt) {
        rejected.push(
          `${file.name}: unsupported MIME/file type. Allowed: PDF, JPG, PNG, XLSX, DOCX.`
        );
        continue;
      }
      if (file.size > MAX_UPLOAD_SIZE_BYTES) {
        rejected.push(`${file.name}: exceeds 10 MB limit.`);
        continue;
      }

      validToUpload.push(file);
    }

    if (validToUpload.length === 0) {
      if (rejected.length > 0) {
        setUploadFeedback(rejected.join(' '));
      }
      return;
    }

    setIsUploading(true);
    try {
      const result = await apiUploadDocuments(validToUpload);
      const uploadedFiles = Array.isArray(result.files) ? result.files : [];
      const serverRejected = Array.isArray(result.rejected) ? result.rejected : [];
      const nextFiles = [...files, ...uploadedFiles];

      onChangeField('doc_files', nextFiles);
      if (uploadedFiles.length > 0 && !shareMethods.includes('upload')) {
        onChangeField('doc_share_method', [...shareMethods, 'upload']);
      }

      const allRejected = [...rejected, ...serverRejected];
      if (allRejected.length > 0) {
        setUploadFeedback(allRejected.join(' '));
      }

      setErrors((prev) => {
        const next = { ...prev };
        delete next.doc_files;
        delete next.doc_share_method;
        return next;
      });
    } catch (err) {
      setUploadFeedback(
        [...rejected, err.message || 'File upload failed. Please try again.'].join(' ')
      );
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveFile = (fileId) => {
    const target = files.find((f) => f.id === fileId);
    const nextFiles = files.filter((f) => f.id !== fileId);
    onChangeField('doc_files', nextFiles);
    if (target?.storedName) {
      apiDeleteDocument(target.storedName).catch(() => {
        // Ignore deletion error if file was already removed on server
      });
    }
  };

  const handleLabelChange = (fileId) => (event) => {
    const val = event.target.value.slice(0, 80);
    const nextFiles = files.map((f) =>
      f.id === fileId ? { ...f, label: val } : f
    );
    onChangeField('doc_files', nextFiles);
  };

  const handleToggleShareMethod = (methodValue) => {
    const exists = shareMethods.includes(methodValue);
    const next = exists
      ? shareMethods.filter((m) => m !== methodValue)
      : [...shareMethods, methodValue];
    onChangeField('doc_share_method', next);
    setDraftNotice('');
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy.doc_share_method;
      delete copy.doc_files;
      delete copy.doc_folder_link;
      return copy;
    });
  };

  const handleCopySubject = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(emailSubjectLine);
        setCopiedSubject(true);
        window.setTimeout(() => setCopiedSubject(false), 2000);
      }
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleSaveDraftClick = () => {
    const savedAt = onSaveDraft();
    setDraftNotice(`Draft saved at ${savedAt}.`);
  };

  const handleContinueClick = () => {
    const nextErrors = validateStep4(formData);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }
    onSaveDraft();
    onContinue();
  };

  return (
    <div className="wrap portal-main-section">
      <div className="portal-two-col">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
          {/* UPLOAD FILES */}
          <section className="portal-card" aria-labelledby="upload-files-heading">
            <h3
              id="upload-files-heading"
              className="h3"
              style={{ marginBottom: '8px' }}
            >
              UPLOAD FILES
            </h3>
            <div className="fl" style={{ marginBottom: '12px' }}>
              <label htmlFor="doc_files_input">
                SUPPORTING DOCUMENTS (optional)
              </label>
            </div>

            <div
              className={`portal-dropzone ${isDragging ? 'is-dragging' : ''}`}
              onDragOver={(event) => {
                event.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(event) => {
                event.preventDefault();
                setIsDragging(false);
                processIncomingFiles(event.dataTransfer.files);
              }}
            >
              <svg
                aria-hidden="true"
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#007a00"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
              <div className="cap" style={{ color: '#1c2a20' }}>
                Drag files here, or
              </div>
              <input
                ref={fileInputRef}
                id="doc_files_input"
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png,.xlsx,.docx"
                style={{ display: 'none' }}
                onChange={(event) => {
                  processIncomingFiles(event.target.files);
                  event.target.value = '';
                }}
              />
              <button
                type="button"
                className="btn bs"
                disabled={isUploading}
                style={{
                  border: 0,
                  cursor: isUploading ? 'wait' : 'pointer',
                }}
                onClick={() =>
                  fileInputRef.current && fileInputRef.current.click()
                }
              >
                {isUploading ? 'UPLOADING...' : 'CHOOSE FILES'}
              </button>
              <span className="portal-helper">
                PDF, JPG, PNG, XLSX, DOCX. Up to 10 files, 10 MB each.
              </span>
            </div>

            {uploadFeedback && (
              <p
                role="alert"
                className="portal-error"
                style={{ margin: '10px 0 0 0' }}
              >
                {uploadFeedback}
              </p>
            )}
            {errors.doc_files && (
              <p
                role="alert"
                className="portal-error"
                style={{ margin: '10px 0 0 0' }}
              >
                {errors.doc_files}
              </p>
            )}

            {files.length > 0 && (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  marginTop: '16px',
                }}
              >
                <div className="eb" style={{ fontSize: '13px', color: '#0c4a21' }}>
                  SHORT LABEL FOR EACH FILE (optional — max 80 characters)
                </div>
                {files.map((file) => (
                  <div key={file.id} className="portal-file-row">
                    <div
                      className="cap"
                      style={{
                        fontWeight: 600,
                        color: '#1c2a20',
                        wordBreak: 'break-word',
                      }}
                    >
                      {file.name}
                    </div>
                    <div className="cap" style={{ color: '#4f5557' }}>
                      {formatBytes(file.size)}
                    </div>
                    <span
                      className="eb"
                      style={{
                        fontSize: '12px',
                        padding: '3px 8px',
                        background: '#e6f4ea',
                        color: '#007a00',
                      }}
                    >
                      {file.status || 'Scanned'}
                    </span>
                    <div className="fl">
                      <input
                        type="text"
                        maxLength={80}
                        aria-label={`Short label for ${file.name}`}
                        placeholder='e.g. "Milk yield records 2024-25"'
                        value={file.label || ''}
                        onChange={handleLabelChange(file.id)}
                        style={{ minHeight: '38px', fontSize: '15px' }}
                      />
                    </div>
                    <button
                      type="button"
                      className="btn bl"
                      style={{
                        minHeight: '38px',
                        padding: '0 14px',
                        fontSize: '13px',
                        background: '#ffffff',
                        cursor: 'pointer',
                      }}
                      onClick={() => handleRemoveFile(file.id)}
                    >
                      REMOVE
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* LINKS */}
          <section className="portal-card" aria-labelledby="doc-links-heading">
            <h3
              id="doc-links-heading"
              className="h3"
              style={{ marginBottom: '14px' }}
            >
              LINKS
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div
                className={`fl ${errors.doc_folder_link ? 'has-error' : ''}`}
              >
                <label htmlFor="doc_folder_link">
                  LINK TO A FOLDER OF SUPPORTING DOCUMENTS (optional)
                </label>
                <input
                  id="doc_folder_link"
                  type="url"
                  placeholder="https://"
                  value={formData.doc_folder_link}
                  onChange={(e) => {
                    onChangeField('doc_folder_link', e.target.value);
                    if (errors.doc_folder_link) {
                      setErrors((prev) => {
                        const copy = { ...prev };
                        delete copy.doc_folder_link;
                        return copy;
                      });
                    }
                  }}
                />
                <span className="portal-helper">
                  Google Drive, OneDrive or Dropbox, set to &ldquo;anyone with the
                  link can view&rdquo;.
                </span>
                {errors.doc_folder_link && (
                  <span className="portal-error">{errors.doc_folder_link}</span>
                )}
              </div>

              <div className={`fl ${errors.doc_video_link ? 'has-error' : ''}`}>
                <label htmlFor="doc_video_link">
                  LINK TO A SHORT VIDEO ABOUT THE WORK (optional)
                </label>
                <input
                  id="doc_video_link"
                  type="url"
                  placeholder="https://"
                  value={formData.doc_video_link}
                  onChange={(e) => {
                    onChangeField('doc_video_link', e.target.value);
                    if (errors.doc_video_link) {
                      setErrors((prev) => {
                        const copy = { ...prev };
                        delete copy.doc_video_link;
                        return copy;
                      });
                    }
                  }}
                />
                <span className="portal-helper">
                  Up to 3 minutes. YouTube, Drive or similar.
                </span>
                {errors.doc_video_link && (
                  <span className="portal-error">{errors.doc_video_link}</span>
                )}
              </div>
            </div>
          </section>

          {/* HOW YOU ARE SHARING */}
          <section className="portal-card" aria-labelledby="share-method-heading">
            <h3
              id="share-method-heading"
              className="h3"
              style={{ marginBottom: '8px' }}
            >
              HOW YOU ARE SHARING
            </h3>
            <div className="cap" style={{ marginBottom: '12px', fontWeight: 500 }}>
              How are you sharing the supporting documents?{' '}
              <span style={{ color: '#a61b1b' }}>*</span>
            </div>

            <div className="portal-option-list">
              {DOC_SHARE_OPTIONS.map((opt) => {
                const checked = shareMethods.includes(opt.value);
                return (
                  <label
                    key={opt.value}
                    className={`portal-check-card ${checked ? 'is-selected' : ''}`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleToggleShareMethod(opt.value)}
                    />
                    <span className="cap" style={{ color: '#1c2a20', fontSize: '16px' }}>
                      {opt.label}
                    </span>
                  </label>
                );
              })}
            </div>

            {errors.doc_share_method && (
              <div className="portal-error" style={{ marginTop: '8px' }}>
                {errors.doc_share_method}
              </div>
            )}

            {shareMethods.includes('email') && (
              <div
                style={{
                  marginTop: '14px',
                  padding: '14px 16px',
                  background: '#f6f2dc',
                  borderLeft: '5px solid #e9a800',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                }}
              >
                <div className="cap" style={{ color: '#1c2a20' }}>
                  Use this exact subject line when emailing{' '}
                  <strong>info@bgmfoundation.org</strong>:
                  <div
                    style={{
                      marginTop: '4px',
                      fontFamily: 'monospace',
                      fontWeight: 700,
                      color: '#0c4a21',
                      fontSize: '15px',
                    }}
                  >
                    {emailSubjectLine}
                  </div>
                </div>
                <button
                  type="button"
                  className="btn bl"
                  style={{
                    minHeight: '38px',
                    padding: '0 14px',
                    fontSize: '13px',
                    background: '#ffffff',
                    cursor: 'pointer',
                  }}
                  onClick={handleCopySubject}
                >
                  {copiedSubject ? 'COPIED' : 'COPY SUBJECT'}
                </button>
              </div>
            )}
          </section>

          {draftNotice && (
            <p
              role="status"
              className="cap"
              style={{
                margin: 0,
                padding: '10px 14px',
                background: '#f6f2dc',
                borderLeft: '4px solid #007a00',
                color: '#1c2a20',
              }}
            >
              {draftNotice}
            </p>
          )}

          <div className="portal-actions-bar">
            <button
              type="button"
              className="btn bl"
              style={{ background: '#ffffff', cursor: 'pointer' }}
              onClick={onBack}
            >
              BACK
            </button>
            <div className="portal-actions-right">
              <button
                type="button"
                className="btn bl"
                style={{ background: '#ffffff', cursor: 'pointer' }}
                onClick={handleSaveDraftClick}
              >
                SAVE DRAFT
              </button>
              <button
                type="button"
                className="btn bp"
                style={{ border: 0, cursor: 'pointer' }}
                onClick={handleContinueClick}
              >
                SAVE AND CONTINUE
              </button>
            </div>
          </div>
        </div>

        <NeedHelpSidebar />
      </div>
    </div>
  );
}
