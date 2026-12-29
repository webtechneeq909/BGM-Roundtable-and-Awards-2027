import { useState } from 'react';
import { getCategoryDetails } from '../../../data/nominationWizardData';
import { NeedHelpSidebar } from '../NeedHelpSidebar';

export function Step6Confirmation({
  user,
  formData,
  savedEntries,
  onStartAnotherEntry,
  onResumeDraft,
  onViewSubmitted,
}) {
  const [showMyEntries, setShowMyEntries] = useState(false);

  const categoryInfo = getCategoryDetails(
    formData.entry_track,
    formData.category
  );

  const handleDownloadPdf = () => {
    window.print();
  };

  return (
    <>
      <div className="wrap portal-main-section portal-no-print">
        <div className="portal-two-col">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Green Chamfered Confirmation Card */}
            <section
              className="chamfer-lg"
              aria-labelledby="nomination-received-heading"
              style={{
                background: '#0c4a21',
                color: '#ffffff',
                padding: '34px 36px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              <div
                id="nomination-received-heading"
                className="eb"
                style={{ color: '#e9a800', fontSize: '14px' }}
              >
                NOMINATION RECEIVED
              </div>
              <div className="cap" style={{ color: '#c9d48c', fontSize: '16px' }}>
                Your Entry ID
              </div>
              <div
                style={{
                  fontFamily: 'Oswald, sans-serif',
                  fontSize: 'clamp(34px, 5vw, 52px)',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  lineHeight: 1.05,
                  color: '#ffffff',
                }}
              >
                {formData.entryId}
              </div>

              <div className="cap" style={{ color: '#c9d48c', fontSize: '15px' }}>
                Submitted on {formData.submittedAtIst} | {categoryInfo.title} |
                Nominee: {formData.nominee_name || '—'}
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '12px',
                  marginTop: '10px',
                }}
              >
                <button
                  type="button"
                  className="btn bp"
                  style={{ border: 0, cursor: 'pointer' }}
                  onClick={handleDownloadPdf}
                >
                  DOWNLOAD PDF COPY
                </button>
                <button
                  type="button"
                  className="btn bo"
                  style={{ background: 'transparent', cursor: 'pointer' }}
                  onClick={onStartAnotherEntry}
                >
                  START ANOTHER ENTRY
                </button>
              </div>
            </section>

            {/* WHAT HAPPENS NEXT */}
            <section className="portal-card" aria-labelledby="what-next-heading">
              <h3
                id="what-next-heading"
                className="h3"
                style={{ marginBottom: '14px' }}
              >
                WHAT HAPPENS NEXT
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                <div
                  style={{
                    display: 'flex',
                    gap: '14px',
                    alignItems: 'flex-start',
                    padding: '14px 0',
                    borderBottom: '1px solid #d9d6ca',
                  }}
                >
                  <span
                    style={{
                      width: '26px',
                      height: '26px',
                      background: '#0c4a21',
                      color: '#ffffff',
                      fontFamily: 'Oswald, sans-serif',
                      fontSize: '14px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    1
                  </span>
                  <div className="cap" style={{ color: '#1c2a20', fontSize: '16px' }}>
                    A confirmation email with your Entry ID and a PDF copy of your
                    entry is on its way to{' '}
                    <strong>{user?.acc_email || 'your email address'}</strong>.
                    {formData.nomination_type === 'other' &&
                      formData.nominee_aware === 'Yes' &&
                      formData.nominee_email && (
                        <>
                          {' '}
                          A copy is also queued for the nominee at{' '}
                          <strong>{formData.nominee_email}</strong>.
                        </>
                      )}
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    gap: '14px',
                    alignItems: 'flex-start',
                    padding: '14px 0',
                    borderBottom: '1px solid #d9d6ca',
                  }}
                >
                  <span
                    style={{
                      width: '26px',
                      height: '26px',
                      background: '#0c4a21',
                      color: '#ffffff',
                      fontFamily: 'Oswald, sans-serif',
                      fontSize: '14px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    2
                  </span>
                  <div className="cap" style={{ color: '#1c2a20', fontSize: '16px' }}>
                    The jury scores every eligible entry independently.
                    Shortlisted nominees may be contacted for more information.
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    gap: '14px',
                    alignItems: 'flex-start',
                    padding: '14px 0',
                  }}
                >
                  <span
                    style={{
                      width: '26px',
                      height: '26px',
                      background: '#0c4a21',
                      color: '#ffffff',
                      fontFamily: 'Oswald, sans-serif',
                      fontSize: '14px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    3
                  </span>
                  <div className="cap" style={{ color: '#1c2a20', fontSize: '16px' }}>
                    Winners are announced and honoured at the BGM National Cattle
                    and Dairy Roundtable and Awards on 5 March 2027 in Mumbai.
                    Shortlisted nominees hear from BGM before then.
                  </div>
                </div>
              </div>
            </section>

            {/* GO TO MY ENTRIES */}
            <div>
              <button
                type="button"
                className="btn bs"
                style={{ border: 0, cursor: 'pointer' }}
                onClick={() => setShowMyEntries((prev) => !prev)}
              >
                {showMyEntries ? 'HIDE MY ENTRIES' : 'GO TO MY ENTRIES'}
              </button>
            </div>

            {showMyEntries && (
              <section className="portal-card" aria-label="My entries">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '10px',
                    marginBottom: '12px',
                  }}
                >
                  <h3 className="h3">
                    MY ENTRIES ({savedEntries.length})
                  </h3>
                  <button
                    type="button"
                    className="btn bp"
                    style={{
                      border: 0,
                      cursor: 'pointer',
                      minHeight: '40px',
                      padding: '0 16px',
                      fontSize: '14px',
                    }}
                    onClick={onStartAnotherEntry}
                  >
                    START NEW ENTRY
                  </button>
                </div>

                {savedEntries.length === 0 ? (
                  <p className="cap" style={{ margin: 0, color: '#4f5557' }}>
                    No entries found for this session yet.
                  </p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    {savedEntries.map((entry) => {
                      const cat = getCategoryDetails(
                        entry.entry_track,
                        entry.category
                      );
                      const isSubmitted = entry.status === 'Submitted';
                      const displayId = isSubmitted
                        ? entry.entryId
                        : entry.draftEntryId;
                      return (
                        <div
                          key={displayId}
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '14px 0',
                            borderBottom: '1px solid #d9d6ca',
                          }}
                        >
                          <div>
                            <div
                              className="eb"
                              style={{ fontSize: '13px', color: '#4f5557' }}
                            >
                              {displayId}
                            </div>
                            <div style={{ fontWeight: 600, color: '#1c2a20' }}>
                              {entry.work_title ||
                                entry.nominee_name ||
                                cat.title}
                            </div>
                            <div className="cap" style={{ color: '#4f5557', fontSize: '14px' }}>
                              {cat.title}
                              {entry.nominee_name ? ` | ${entry.nominee_name}` : ''}
                            </div>
                          </div>

                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '12px',
                            }}
                          >
                            <span
                              className="eb"
                              style={{
                                fontSize: '12px',
                                padding: '4px 10px',
                                background: isSubmitted ? '#007a00' : '#f6f2dc',
                                color: isSubmitted ? '#ffffff' : '#0c4a21',
                                border: isSubmitted
                                  ? 'none'
                                  : '1px solid #d9d6ca',
                              }}
                            >
                              {entry.status}
                            </span>

                            {isSubmitted ? (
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
                                onClick={() => onViewSubmitted(entry)}
                              >
                                VIEW
                              </button>
                            ) : (
                              <button
                                type="button"
                                className="btn bp"
                                style={{
                                  minHeight: '38px',
                                  padding: '0 14px',
                                  fontSize: '13px',
                                  border: 0,
                                  cursor: 'pointer',
                                }}
                                onClick={() => onResumeDraft(entry)}
                              >
                                CONTINUE DRAFT
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            )}
          </div>

          <NeedHelpSidebar />
        </div>
      </div>

      {/* Print-only PDF Copy View */}
      <div className="portal-print-only" aria-hidden="true">
        <h1 style={{ fontFamily: 'Oswald, sans-serif', margin: '0 0 4px 0' }}>
          BGM NATIONAL CATTLE &amp; DAIRY AWARDS 2027 — OFFICIAL ENTRY COPY
        </h1>
        <p style={{ margin: '0 0 16px 0' }}>
          <strong>Entry ID:</strong> {formData.entryId} |{' '}
          <strong>Submitted:</strong> {formData.submittedAtIst} |{' '}
          <strong>Category:</strong> {categoryInfo.title} ({categoryInfo.code})
        </p>
        <hr />
        <p>
          <strong>Account Holder:</strong> {user?.acc_full_name} (
          {user?.acc_email})
        </p>
        {formData.nomination_type === 'other' && (
          <div>
            <h3>A. Nominator</h3>
            <p>
              {formData.nominator_name} ({formData.nominator_designation},{' '}
              {formData.nominator_organisation}) | {formData.nominator_email} |{' '}
              {formData.nominator_mobile}
            </p>
          </div>
        )}
        <h3>B. Nominee</h3>
        <p>
          <strong>Name:</strong> {formData.nominee_name} ({formData.nominee_kind}
          , {formData.nominee_profile})
          <br />
          <strong>Organisation:</strong>{' '}
          {formData.nominee_organisation || 'Independent'}
          <br />
          <strong>Location:</strong> {formData.nominee_city},{' '}
          {formData.nominee_district}, {formData.nominee_state}
          <br />
          <strong>Contact:</strong> {formData.nominee_email}{' '}
          {formData.nominee_mobile ? `| ${formData.nominee_mobile}` : ''}
        </p>
        <h3>C. The Work</h3>
        <p>
          <strong>Title:</strong> {formData.work_title}
          <br />
          <strong>Duration:</strong> {formData.work_duration} |{' '}
          <strong>Geography:</strong> {formData.work_geography}
          <br />
          <strong>Problem:</strong> {formData.work_problem}
          <br />
          <strong>What Was Done:</strong> {formData.work_done}
        </p>
        <h3>D. Results and Evidence</h3>
        <p>
          <strong>Cattle Benefited:</strong> {formData.result_cattle_count} |{' '}
          <strong>Beneficiaries:</strong> {formData.result_beneficiary_count}
          <br />
          <strong>Impact:</strong> {formData.result_impact}
          <br />
          <strong>Originality:</strong> {formData.result_originality || '—'}
          <br />
          <strong>Scale:</strong> {formData.result_scale || '—'}
          <br />
          <strong>Evidence:</strong> {formData.result_evidence || '—'}
        </p>
        <h3>E. References</h3>
        <p>
          1. {formData.ref1_name} — {formData.ref1_designation_org} (
          {formData.ref1_email})
          {formData.ref2_name && (
            <>
              <br />
              2. {formData.ref2_name} — {formData.ref2_designation_org} (
              {formData.ref2_email})
            </>
          )}
        </p>
        <h3>F. Documents</h3>
        <p>
          Files: {(formData.doc_files || []).map((f) => f.name).join(', ') || 'None'}{' '}
          | Folder: {formData.doc_folder_link || '—'} | Video:{' '}
          {formData.doc_video_link || '—'}
        </p>
      </div>
    </>
  );
}
