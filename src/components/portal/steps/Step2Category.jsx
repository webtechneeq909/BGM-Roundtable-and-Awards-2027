import { useState } from 'react';
import {
  AWARD_CATEGORIES,
  ENTRY_TRACK_OPTIONS,
  NOMINATION_TYPE_OPTIONS,
  validateStep2,
} from '../../../data/nominationWizardData';
import { NeedHelpSidebar } from '../NeedHelpSidebar';

export function Step2Category({
  formData,
  onChangeField,
  onBack,
  onSaveDraft,
  onContinue,
}) {
  const [errors, setErrors] = useState({});
  const [draftNotice, setDraftNotice] = useState('');

  const handleSelect = (field, value) => {
    onChangeField(field, value);
    setDraftNotice('');
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSaveDraftClick = () => {
    const savedAt = onSaveDraft();
    setDraftNotice(`Draft saved at ${savedAt}.`);
  };

  const handleContinueClick = () => {
    const nextErrors = validateStep2(formData);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }
    onContinue();
  };

  return (
    <div className="wrap portal-main-section">
      <div className="portal-two-col">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
          {/* ENTRY TYPE */}
          <section className="portal-card" aria-labelledby="entry-type-heading">
            <h3 id="entry-type-heading" className="h3" style={{ marginBottom: '10px' }}>
              ENTRY TYPE
            </h3>
            <div
              className="cap"
              style={{ marginBottom: '12px', fontWeight: 500 }}
            >
              Which entry are you making? <span style={{ color: '#a61b1b' }}>*</span>
            </div>

            <div className="portal-option-list" role="radiogroup" aria-label="Entry type">
              {ENTRY_TRACK_OPTIONS.map((option) => {
                const selected = formData.entry_track === option.value;
                return (
                  <label
                    key={option.value}
                    className={`portal-radio-card ${selected ? 'is-selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="entry_track"
                      value={option.value}
                      checked={selected}
                      onChange={() => handleSelect('entry_track', option.value)}
                    />
                    <span className="cap" style={{ fontSize: '16px', color: '#1c2a20' }}>
                      {option.label}
                    </span>
                  </label>
                );
              })}
            </div>
            {errors.entry_track && (
              <div className="portal-error" style={{ marginTop: '8px' }}>
                {errors.entry_track}
              </div>
            )}
          </section>

          {/* WHO IS NOMINATING */}
          <section className="portal-card" aria-labelledby="who-nominating-heading">
            <h3
              id="who-nominating-heading"
              className="h3"
              style={{ marginBottom: '10px' }}
            >
              WHO IS NOMINATING
            </h3>
            <div
              className="cap"
              style={{ marginBottom: '12px', fontWeight: 500 }}
            >
              Who is making this nomination? <span style={{ color: '#a61b1b' }}>*</span>
            </div>

            <div
              className="portal-option-list"
              role="radiogroup"
              aria-label="Who is nominating"
            >
              {NOMINATION_TYPE_OPTIONS.map((option) => {
                const selected = formData.nomination_type === option.value;
                return (
                  <label
                    key={option.value}
                    className={`portal-radio-card ${selected ? 'is-selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="nomination_type"
                      value={option.value}
                      checked={selected}
                      onChange={() =>
                        handleSelect('nomination_type', option.value)
                      }
                    />
                    <span className="cap" style={{ fontSize: '16px', color: '#1c2a20' }}>
                      {option.label}
                    </span>
                  </label>
                );
              })}
            </div>
            {errors.nomination_type && (
              <div className="portal-error" style={{ marginTop: '8px' }}>
                {errors.nomination_type}
              </div>
            )}
          </section>

          {/* AWARD CATEGORY (only when entry_track === 'main') */}
          {formData.entry_track === 'main' ? (
            <section className="portal-card" aria-labelledby="award-category-heading">
              <h3
                id="award-category-heading"
                className="h3"
                style={{ marginBottom: '6px' }}
              >
                AWARD CATEGORY
              </h3>
              <p className="cap" style={{ margin: '0 0 14px 0', color: '#4f5557' }}>
                Work that spans several themes goes under the category closest to
                its main result.
              </p>
              <div
                className="cap"
                style={{ marginBottom: '12px', fontWeight: 500 }}
              >
                Category of nomination <span style={{ color: '#a61b1b' }}>*</span>
              </div>

              <div
                className="portal-category-grid"
                role="radiogroup"
                aria-label="Award category"
              >
                {AWARD_CATEGORIES.map((cat) => {
                  const selected = formData.category === cat.code;
                  return (
                    <label
                      key={cat.code}
                      className={`portal-category-card ${selected ? 'is-selected' : ''}`}
                    >
                      <input
                        type="radio"
                        name="category"
                        value={cat.code}
                        checked={selected}
                        onChange={() => handleSelect('category', cat.code)}
                      />
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span
                          style={{
                            fontFamily: 'Oswald, sans-serif',
                            fontSize: '17px',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            color: '#0c4a21',
                            lineHeight: 1.2,
                          }}
                        >
                          {cat.title}
                        </span>
                        <span className="cap" style={{ color: '#1c2a20', fontSize: '14px' }}>
                          {cat.description}
                        </span>
                        <span
                          className="eb"
                          style={{
                            fontSize: '12px',
                            color: '#4f5557',
                            marginTop: '2px',
                          }}
                        >
                          Code {cat.code}
                        </span>
                      </div>
                    </label>
                  );
                })}
              </div>
              {errors.category && (
                <div className="portal-error" style={{ marginTop: '10px' }}>
                  {errors.category}
                </div>
              )}
            </section>
          ) : (
            <section
              className="portal-card"
              style={{ background: '#f6f2dc', borderLeft: '6px solid #007a00' }}
            >
              <div className="eb" style={{ color: '#007a00', fontSize: '13px' }}>
                Short entry selected | Code GWC
              </div>
              <h3 className="h3" style={{ marginTop: '4px', marginBottom: '6px' }}>
                GRASSROOTS AND WOMEN CHANGEMAKERS
              </h3>
              <p className="cap" style={{ margin: 0, color: '#1c2a20' }}>
                You do not need to pick one of the five main categories. Step 3
                loads the streamlined 5-minute entry form (English, Hindi or
                Gujarati).
              </p>
            </section>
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
