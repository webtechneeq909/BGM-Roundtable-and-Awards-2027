import { useState } from 'react';
import {
  DECLARATIONS,
  DOC_SHARE_OPTIONS,
  HEARD_FROM_OPTIONS,
  SUBMISSION_DEADLINE_ISO,
  getCategoryDetails,
  validateAllBeforeSubmit,
} from '../../../data/nominationWizardData';
import { NeedHelpSidebar } from '../NeedHelpSidebar';

function GlanceRow({
  stepLabel,
  summaryText,
  missingCount,
  missingMessages,
  onEdit,
  children,
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      style={{
        padding: '14px 0',
        borderBottom: '1px solid #d9d6ca',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(150px, 210px) minmax(0, 1fr) auto',
          gap: '10px 16px',
          alignItems: 'center',
        }}
      >
        <div
          className="eb"
          style={{ fontSize: '13px', color: '#4f5557', fontWeight: 600 }}
        >
          {stepLabel}
        </div>
        <div className="cap" style={{ color: '#1c2a20', fontSize: '15px' }}>
          {summaryText}
          {missingCount > 0 && (
            <span
              style={{
                display: 'inline-block',
                marginLeft: '10px',
                padding: '2px 8px',
                background: '#fde8e8',
                color: '#a61b1b',
                fontFamily: 'Oswald, sans-serif',
                fontSize: '12px',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              {missingCount} missing required
            </span>
          )}
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            style={{
              background: 'transparent',
              border: 0,
              color: '#4f5557',
              textDecoration: 'underline',
              fontSize: '13px',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            {expanded ? 'Hide' : 'Details'}
          </button>
          <button
            type="button"
            onClick={onEdit}
            className="eb"
            style={{
              background: 'transparent',
              border: 0,
              color: '#007a00',
              textDecoration: 'underline',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              padding: 0,
            }}
          >
            EDIT
          </button>
        </div>
      </div>

      {missingCount > 0 && (
        <div
          role="alert"
          className="cap"
          style={{
            marginTop: '8px',
            padding: '8px 12px',
            background: '#fff5f5',
            borderLeft: '4px solid #b42318',
            color: '#a61b1b',
            fontSize: '14px',
          }}
        >
          {missingMessages.join(' • ')}
        </div>
      )}

      {expanded && (
        <div
          style={{
            marginTop: '12px',
            padding: '12px 14px',
            background: '#fbfaf4',
            border: '1px solid #d9d6ca',
            fontSize: '14px',
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}

export function Step5Review({
  formData,
  savedEntries,
  onChangeField,
  onJumpToStep,
  onSaveDraft,
  onBack,
  onSubmitConfirmed,
}) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [draftNotice, setDraftNotice] = useState('');
  const [deadlineError, setDeadlineError] = useState('');
  const [submitError, setSubmitError] = useState('');

  const { step2Errors, step3Errors, step4Errors, hasAnyErrors } =
    validateAllBeforeSubmit(formData, savedEntries);

  const categoryInfo = getCategoryDetails(
    formData.entry_track,
    formData.category
  );

  const allDeclared = DECLARATIONS.every((d) => Boolean(formData[d.key]));
  const canSubmit = !hasAnyErrors && allDeclared && !isSubmitting;

  const nominatorKeys = [
    'nominator_name',
    'nominator_designation',
    'nominator_organisation',
    'nominator_email',
    'nominator_mobile',
    'nominator_relationship',
    'nominator_relationship_other',
    'nominee_aware',
  ];
  const nomineeKeys = [
    'nominee_kind',
    'nominee_profile',
    'nominee_name',
    'nominee_organisation',
    'nominee_city',
    'nominee_district',
    'nominee_state',
    'nominee_email',
    'nominee_mobile',
    'nominee_website',
  ];
  const workKeys = [
    'work_title',
    'work_problem',
    'work_done',
    'work_duration',
    'work_geography',
    'result_cattle_count',
    'result_beneficiary_count',
    'result_impact',
    'result_originality',
    'result_scale',
    'result_evidence',
  ];
  const refKeys = [
    'ref1_name',
    'ref1_designation_org',
    'ref1_email',
    'ref1_mobile',
    'ref2_name',
    'ref2_designation_org',
    'ref2_email',
    'ref2_mobile',
  ];

  const getSubsetMessages = (sourceErrors, keys) =>
    keys.filter((k) => sourceErrors[k]).map((k) => sourceErrors[k]);

  const step2Msgs = Object.values(step2Errors);
  const nominatorMsgs = getSubsetMessages(step3Errors, nominatorKeys);
  const nomineeMsgs = getSubsetMessages(step3Errors, nomineeKeys);
  const workMsgs = getSubsetMessages(step3Errors, workKeys);
  const refMsgs = getSubsetMessages(step3Errors, refKeys);
  const docMsgs = Object.values(step4Errors);

  const refCountComplete =
    (formData.ref1_name && formData.ref1_email ? 1 : 0) +
    (formData.ref2_name && formData.ref2_email ? 1 : 0);

  const docsSummaryParts = [];
  if ((formData.doc_files || []).length > 0) {
    docsSummaryParts.push(
      `${formData.doc_files.length} file${
        formData.doc_files.length === 1 ? '' : 's'
      } uploaded`
    );
  }
  if ((formData.doc_folder_link || '').trim()) {
    docsSummaryParts.push('folder link added');
  }
  if ((formData.doc_video_link || '').trim()) {
    docsSummaryParts.push('video link added');
  }
  if ((formData.doc_share_method || []).includes('email')) {
    docsSummaryParts.push('sharing via email');
  }

  const handleToggleHeardFrom = (option) => {
    const current = formData.heard_from || [];
    const exists = current.includes(option);
    const next = exists
      ? current.filter((item) => item !== option)
      : [...current, option];
    onChangeField('heard_from', next);
    if (option === 'Other (please specify)' && exists) {
      onChangeField('heard_from_other', '');
    }
  };

  const handleSaveDraftClick = () => {
    const savedAt = onSaveDraft();
    setDraftNotice(`Draft saved at ${savedAt}.`);
  };

  const handleOpenConfirm = () => {
    if (!canSubmit) return;
    setDeadlineError('');
    const deadlineTs = Date.parse(SUBMISSION_DEADLINE_ISO);
    if (!Number.isNaN(deadlineTs) && Date.now() > deadlineTs) {
      setDeadlineError(
        'Submissions closed on 15 February 2027 at 11:59:59 PM IST.'
      );
      return;
    }
    setConfirmOpen(true);
  };

  const handleConfirmSubmit = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setSubmitError('');
    try {
      await onSubmitConfirmed();
      setConfirmOpen(false);
    } catch (err) {
      setSubmitError(
        err.message || 'Submission failed. Please check your connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="wrap portal-main-section">
      <div className="portal-two-col">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
          {/* YOUR ENTRY AT A GLANCE */}
          <section className="portal-card" aria-labelledby="glance-heading">
            <h3
              id="glance-heading"
              className="h3"
              style={{ marginBottom: '12px' }}
            >
              YOUR ENTRY AT A GLANCE
            </h3>

            {hasAnyErrors && (
              <div
                role="alert"
                className="cap"
                style={{
                  marginBottom: '12px',
                  padding: '12px 14px',
                  background: '#fff5f5',
                  border: '1px solid #f5c2c7',
                  borderLeft: '5px solid #b42318',
                  color: '#a61b1b',
                }}
              >
                Some required information is missing or needs attention. Click{' '}
                <strong>EDIT</strong> on any flagged section below before
                submitting.
              </div>
            )}

            <GlanceRow
              stepLabel="STEP 2 | CATEGORY"
              summaryText={`${
                formData.entry_track === 'grassroots'
                  ? 'Short entry'
                  : 'Main nomination'
              } | ${
                formData.nomination_type === 'other'
                  ? 'Nominating another person/team'
                  : 'Self'
              } | ${categoryInfo.title}`}
              missingCount={step2Msgs.length}
              missingMessages={step2Msgs}
              onEdit={() => onJumpToStep(2)}
            >
              <div>
                <strong>Track:</strong>{' '}
                {formData.entry_track === 'grassroots'
                  ? 'Grassroots and Women Changemakers (GWC)'
                  : 'Main nomination'}
              </div>
              <div>
                <strong>Who is nominating:</strong>{' '}
                {formData.nomination_type === 'other' ? 'Third party' : 'Self'}
              </div>
              <div>
                <strong>Category:</strong> {categoryInfo.title} (
                {categoryInfo.code || 'Unselected'})
              </div>
            </GlanceRow>

            {formData.nomination_type === 'other' && (
              <GlanceRow
                stepLabel="STEP 3 | NOMINATOR"
                summaryText={`${
                  formData.nominator_name || '[Nominator name]'
                } | ${formData.nominator_organisation || '[Organisation]'}`}
                missingCount={nominatorMsgs.length}
                missingMessages={nominatorMsgs}
                onEdit={() => onJumpToStep(3)}
              >
                <div>
                  <strong>Name:</strong> {formData.nominator_name || '—'}
                </div>
                <div>
                  <strong>Designation &amp; Org:</strong>{' '}
                  {formData.nominator_designation || '—'},{' '}
                  {formData.nominator_organisation || '—'}
                </div>
                <div>
                  <strong>Email / Mobile:</strong>{' '}
                  {formData.nominator_email || '—'}{' '}
                  {formData.nominator_mobile
                    ? `| ${formData.nominator_mobile}`
                    : ''}
                </div>
                <div>
                  <strong>Relationship:</strong>{' '}
                  {formData.nominator_relationship === 'Other (please specify)'
                    ? formData.nominator_relationship_other
                    : formData.nominator_relationship || '—'}
                </div>
                <div>
                  <strong>Nominee aware:</strong>{' '}
                  {formData.nominee_aware || '—'}
                </div>
              </GlanceRow>
            )}

            <GlanceRow
              stepLabel="STEP 3 | NOMINEE"
              summaryText={`${formData.nominee_name || '[Nominee name]'}, ${
                formData.nominee_district || '[District]'
              }, ${formData.nominee_state || '[State]'}`}
              missingCount={nomineeMsgs.length}
              missingMessages={nomineeMsgs}
              onEdit={() => onJumpToStep(3)}
            >
              <div>
                <strong>Nominee type:</strong> {formData.nominee_kind || '—'} (
                {formData.nominee_profile || '—'})
              </div>
              <div>
                <strong>Organisation:</strong>{' '}
                {formData.nominee_organisation || 'Independent'}
              </div>
              <div>
                <strong>Location:</strong> {formData.nominee_city || '—'},{' '}
                {formData.nominee_district || '—'},{' '}
                {formData.nominee_state || '—'}
              </div>
              <div>
                <strong>Contact:</strong> {formData.nominee_email || '—'}{' '}
                {formData.nominee_mobile ? `| ${formData.nominee_mobile}` : ''}
              </div>
            </GlanceRow>

            <GlanceRow
              stepLabel="STEP 3 | THE WORK"
              summaryText={`${formData.work_title || '[Title of the work]'} | ${
                formData.work_duration || '[Duration]'
              } | ${
                formData.result_cattle_count !== ''
                  ? `${Number(formData.result_cattle_count).toLocaleString('en-IN')} cattle`
                  : '[Cattle count]'
              }`}
              missingCount={workMsgs.length}
              missingMessages={workMsgs}
              onEdit={() => onJumpToStep(3)}
            >
              <div>
                <strong>Geography:</strong> {formData.work_geography || '—'}
              </div>
              <div>
                <strong>Beneficiaries:</strong>{' '}
                {formData.result_beneficiary_count !== ''
                  ? Number(formData.result_beneficiary_count).toLocaleString(
                      'en-IN'
                    )
                  : '—'}
              </div>
              <div style={{ marginTop: '6px' }}>
                <strong>Problem:</strong> {formData.work_problem || '—'}
              </div>
              <div style={{ marginTop: '6px' }}>
                <strong>What was done:</strong> {formData.work_done || '—'}
              </div>
              <div style={{ marginTop: '6px' }}>
                <strong>Impact:</strong> {formData.result_impact || '—'}
              </div>
            </GlanceRow>

            <GlanceRow
              stepLabel="STEP 3 | REFERENCES"
              summaryText={`${refCountComplete} of ${
                formData.entry_track === 'grassroots' ? '1–2' : '2'
              } complete`}
              missingCount={refMsgs.length}
              missingMessages={refMsgs}
              onEdit={() => onJumpToStep(3)}
            >
              <div>
                <strong>Reference 1:</strong> {formData.ref1_name || '—'} (
                {formData.ref1_designation_org || '—'}) —{' '}
                {formData.ref1_email || '—'}
              </div>
              {(formData.ref2_name || formData.ref2_email) && (
                <div>
                  <strong>Reference 2:</strong> {formData.ref2_name || '—'} (
                  {formData.ref2_designation_org || '—'}) —{' '}
                  {formData.ref2_email || '—'}
                </div>
              )}
            </GlanceRow>

            <GlanceRow
              stepLabel="STEP 4 | DOCUMENTS"
              summaryText={
                docsSummaryParts.length > 0
                  ? docsSummaryParts.join(' | ')
                  : 'No documents or sharing method specified'
              }
              missingCount={docMsgs.length}
              missingMessages={docMsgs}
              onEdit={() => onJumpToStep(4)}
            >
              {(formData.doc_files || []).length > 0 && (
                <div>
                  <strong>Uploaded files:</strong>{' '}
                  {formData.doc_files
                    .map((f) => (f.label ? `${f.name} (${f.label})` : f.name))
                    .join(', ')}
                </div>
              )}
              {formData.doc_folder_link && (
                <div>
                  <strong>Folder link:</strong> {formData.doc_folder_link}
                </div>
              )}
              {formData.doc_video_link && (
                <div>
                  <strong>Video link:</strong> {formData.doc_video_link}
                </div>
              )}
              <div>
                <strong>Sharing method:</strong>{' '}
                {(formData.doc_share_method || [])
                  .map(
                    (val) =>
                      DOC_SHARE_OPTIONS.find((o) => o.value === val)?.label ||
                      val
                  )
                  .join(', ') || '—'}
              </div>
            </GlanceRow>
          </section>

          {/* DECLARATION */}
          <section className="portal-card" aria-labelledby="declaration-heading">
            <h3
              id="declaration-heading"
              className="h3"
              style={{ marginBottom: '12px' }}
            >
              DECLARATION
            </h3>
            <div className="portal-option-list">
              {DECLARATIONS.map((item) => {
                const checked = Boolean(formData[item.key]);
                return (
                  <label
                    key={item.key}
                    className={`portal-check-card ${checked ? 'is-selected' : ''}`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) => onChangeField(item.key, e.target.checked)}
                    />
                    <span className="cap" style={{ color: '#1c2a20', fontSize: '16px' }}>
                      {item.label} <span style={{ color: '#a61b1b' }}>*</span>
                    </span>
                  </label>
                );
              })}
            </div>
            {!allDeclared && (
              <p className="portal-helper" style={{ margin: '10px 0 0 0' }}>
                Please tick all five declaration boxes above to enable{' '}
                <strong>SUBMIT NOMINATION</strong>.
              </p>
            )}
          </section>

          {/* ONE LAST QUESTION */}
          <section className="portal-card" aria-labelledby="heard-from-heading">
            <h3
              id="heard-from-heading"
              className="h3"
              style={{ marginBottom: '8px' }}
            >
              ONE LAST QUESTION
            </h3>
            <div className="cap" style={{ marginBottom: '12px', fontWeight: 500 }}>
              How did you hear about the Awards? (optional)
            </div>

            <div className="portal-form-grid" style={{ gap: '10px' }}>
              {HEARD_FROM_OPTIONS.map((opt) => {
                const checked = (formData.heard_from || []).includes(opt);
                return (
                  <label
                    key={opt}
                    className={`portal-check-card ${checked ? 'is-selected' : ''}`}
                    style={{ padding: '10px 14px' }}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleToggleHeardFrom(opt)}
                    />
                    <span className="cap" style={{ color: '#1c2a20' }}>
                      {opt}
                    </span>
                  </label>
                );
              })}
            </div>

            {(formData.heard_from || []).includes('Other (please specify)') && (
              <div className="fl" style={{ marginTop: '14px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '8px',
                  }}
                >
                  <label htmlFor="heard_from_other">PLEASE SPECIFY</label>
                  <span className="portal-helper">
                    {(formData.heard_from_other || '').length} / 100
                  </span>
                </div>
                <input
                  id="heard_from_other"
                  type="text"
                  maxLength={100}
                  value={formData.heard_from_other}
                  onChange={(e) =>
                    onChangeField('heard_from_other', e.target.value)
                  }
                />
              </div>
            )}
          </section>

          {deadlineError && (
            <p
              role="alert"
              className="portal-error"
              style={{
                margin: 0,
                padding: '12px 14px',
                background: '#fff5f5',
                borderLeft: '4px solid #b42318',
              }}
            >
              {deadlineError}
            </p>
          )}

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
                disabled={!canSubmit}
                style={{ border: 0, cursor: canSubmit ? 'pointer' : 'not-allowed' }}
                onClick={handleOpenConfirm}
              >
                {isSubmitting ? 'SUBMITTING...' : 'SUBMIT NOMINATION'}
              </button>
            </div>
          </div>
        </div>

        <NeedHelpSidebar />
      </div>

      {/* Confirmation Dialog */}
      {confirmOpen && (
        <div
          className="portal-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-confirm-title"
        >
          <div className="portal-modal-panel">
            <div className="eb" style={{ color: '#007a00', marginBottom: '6px' }}>
              Final confirmation
            </div>
            <h3
              id="submit-confirm-title"
              className="h3"
              style={{ fontSize: '26px', marginBottom: '10px' }}
            >
              Submit now? You cannot edit after this.
            </h3>
            <p className="cap" style={{ margin: '0 0 20px 0', color: '#1c2a20' }}>
              Once submitted, your nomination for{' '}
              <strong>{formData.nominee_name || 'the nominee'}</strong> in{' '}
              <strong>{categoryInfo.title}</strong> is locked and assigned an
              official BGM 2027 Entry ID.
            </p>
            {submitError && (
              <div
                role="alert"
                style={{
                  marginBottom: '16px',
                  padding: '10px 14px',
                  background: '#fdecec',
                  borderLeft: '4px solid #a61b1b',
                  color: '#7a1414',
                  fontSize: '14px',
                  fontWeight: 600,
                }}
              >
                {submitError}
              </div>
            )}
            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: '12px',
                flexWrap: 'wrap',
              }}
            >
              <button
                type="button"
                className="btn bl"
                style={{ background: '#ffffff', cursor: 'pointer' }}
                onClick={() => setConfirmOpen(false)}
              >
                CANCEL
              </button>
              <button
                type="button"
                className="btn bp"
                disabled={isSubmitting}
                style={{
                  border: 0,
                  cursor: isSubmitting ? 'wait' : 'pointer',
                  opacity: isSubmitting ? 0.75 : 1,
                }}
                onClick={handleConfirmSubmit}
              >
                {isSubmitting ? 'SUBMITTING...' : 'CONFIRM & SUBMIT'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
