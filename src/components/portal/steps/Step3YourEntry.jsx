import { useEffect, useRef, useState } from 'react';
import {
  GRASSROOTS_LANGUAGES,
  INDIAN_STATES_AND_UTS,
  NOMINEE_AWARE_OPTIONS,
  NOMINEE_KIND_OPTIONS,
  NOMINEE_PROFILE_OPTIONS,
  RELATIONSHIP_OPTIONS,
  WORK_DURATION_OPTIONS,
  validateStep3,
} from '../../../data/nominationWizardData';
import { NeedHelpSidebar } from '../NeedHelpSidebar';

const FIELD_ORDER = [
  'nominator_name',
  'nominator_designation',
  'nominator_organisation',
  'nominator_email',
  'nominator_mobile',
  'nominator_relationship',
  'nominator_relationship_other',
  'nominee_aware',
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
  'ref1_name',
  'ref1_designation_org',
  'ref1_email',
  'ref1_mobile',
  'ref2_name',
  'ref2_designation_org',
  'ref2_email',
  'ref2_mobile',
];

export function Step3YourEntry({
  formData,
  savedEntries,
  onChangeField,
  onSaveDraft,
  onBack,
  onContinue,
}) {
  const [errors, setErrors] = useState({});
  const [draftNotice, setDraftNotice] = useState('');
  const latestSaveRef = useRef(onSaveDraft);

  const isOtherNominator = formData.nomination_type === 'other';
  const isGrassroots = formData.entry_track === 'grassroots';

  useEffect(() => {
    latestSaveRef.current = onSaveDraft;
  }, [onSaveDraft]);

  // Autosave every 30 seconds while editing Step 3
  useEffect(() => {
    const interval = window.setInterval(() => {
      latestSaveRef.current();
    }, 30000);
    return () => window.clearInterval(interval);
  }, []);

  const handleFieldChange = (field) => (event) => {
    onChangeField(field, event.target.value);
    if (draftNotice) setDraftNotice('');
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleWholeNumberChange = (field) => (event) => {
    const digitsOnly = event.target.value.replace(/\D/g, '');
    onChangeField(field, digitsOnly);
    if (draftNotice) setDraftNotice('');
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleBlurAutosave = () => {
    onSaveDraft();
  };

  const handleSaveDraftClick = () => {
    const savedAt = onSaveDraft();
    setDraftNotice(`Draft saved at ${savedAt}.`);
  };

  const handleContinueClick = () => {
    const nextErrors = validateStep3(
      formData,
      savedEntries,
      formData.draftEntryId
    );
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstKey =
        FIELD_ORDER.find((key) => nextErrors[key]) || Object.keys(nextErrors)[0];
      const target =
        document.getElementById(`field-wrap-${firstKey}`) ||
        document.getElementById(firstKey);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const focusable = target.querySelector('input, select, textarea') || target;
        if (typeof focusable.focus === 'function') {
          focusable.focus({ preventScroll: true });
        }
      }
      return;
    }

    onSaveDraft();
    onContinue();
  };

  return (
    <div className="wrap portal-main-section">
      <div className="portal-two-col">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {isGrassroots && (
            <div
              className="portal-card"
              style={{
                background: '#f6f2dc',
                borderLeft: '6px solid #007a00',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '14px',
              }}
            >
              <div style={{ flex: '1 1 320px' }}>
                <div className="eb" style={{ color: '#007a00', fontSize: '13px' }}>
                  Grassroots &amp; Women Changemakers | Short Entry (~5 mins)
                </div>
                <p className="cap" style={{ margin: '4px 0 0 0', color: '#1c2a20' }}>
                  You can write your answers in English, Hindi (हिन्दी), or
                  Gujarati (ગુજરાતી). Optional detailed fields are marked below.
                </p>
              </div>
              <div className="fl" style={{ minWidth: '190px' }}>
                <label htmlFor="preferred_language">PREFERRED LANGUAGE</label>
                <select
                  id="preferred_language"
                  value={formData.preferred_language || 'en'}
                  onChange={handleFieldChange('preferred_language')}
                  onBlur={handleBlurAutosave}
                >
                  {GRASSROOTS_LANGUAGES.map((lang) => (
                    <option key={lang.value} value={lang.value}>
                      {lang.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* A. ABOUT THE NOMINATOR (Conditional) */}
          {isOtherNominator && (
            <section className="portal-card" aria-labelledby="section-a-heading">
              <h3 id="section-a-heading" className="h3" style={{ marginBottom: '4px' }}>
                A. ABOUT THE NOMINATOR
              </h3>
              <p className="cap" style={{ margin: '0 0 18px 0', color: '#4f5557' }}>
                Shown only when you nominate someone else.
              </p>

              <div className="portal-form-grid">
                <div
                  id="field-wrap-nominator_name"
                  className={`fl ${errors.nominator_name ? 'has-error' : ''}`}
                >
                  <label htmlFor="nominator_name">YOUR FULL NAME *</label>
                  <input
                    id="nominator_name"
                    type="text"
                    value={formData.nominator_name}
                    onChange={handleFieldChange('nominator_name')}
                    onBlur={handleBlurAutosave}
                  />
                  {errors.nominator_name && (
                    <span className="portal-error">{errors.nominator_name}</span>
                  )}
                </div>

                <div
                  id="field-wrap-nominator_designation"
                  className={`fl ${errors.nominator_designation ? 'has-error' : ''}`}
                >
                  <label htmlFor="nominator_designation">YOUR DESIGNATION *</label>
                  <input
                    id="nominator_designation"
                    type="text"
                    value={formData.nominator_designation}
                    onChange={handleFieldChange('nominator_designation')}
                    onBlur={handleBlurAutosave}
                  />
                  {errors.nominator_designation && (
                    <span className="portal-error">
                      {errors.nominator_designation}
                    </span>
                  )}
                </div>

                <div
                  id="field-wrap-nominator_organisation"
                  className={`fl ${errors.nominator_organisation ? 'has-error' : ''}`}
                >
                  <label htmlFor="nominator_organisation">
                    YOUR ORGANISATION OR INSTITUTION *
                  </label>
                  <input
                    id="nominator_organisation"
                    type="text"
                    value={formData.nominator_organisation}
                    onChange={handleFieldChange('nominator_organisation')}
                    onBlur={handleBlurAutosave}
                  />
                  {errors.nominator_organisation && (
                    <span className="portal-error">
                      {errors.nominator_organisation}
                    </span>
                  )}
                </div>

                <div
                  id="field-wrap-nominator_email"
                  className={`fl ${errors.nominator_email ? 'has-error' : ''}`}
                >
                  <label htmlFor="nominator_email">YOUR EMAIL ADDRESS *</label>
                  <input
                    id="nominator_email"
                    type="email"
                    placeholder="name@example.org"
                    value={formData.nominator_email}
                    onChange={handleFieldChange('nominator_email')}
                    onBlur={handleBlurAutosave}
                  />
                  {errors.nominator_email && (
                    <span className="portal-error">{errors.nominator_email}</span>
                  )}
                </div>

                <div
                  id="field-wrap-nominator_mobile"
                  className={`fl ${errors.nominator_mobile ? 'has-error' : ''}`}
                >
                  <label htmlFor="nominator_mobile">YOUR MOBILE NUMBER</label>
                  <input
                    id="nominator_mobile"
                    type="tel"
                    placeholder="98765 43210"
                    value={formData.nominator_mobile}
                    onChange={handleFieldChange('nominator_mobile')}
                    onBlur={handleBlurAutosave}
                  />
                  <span className="portal-helper">
                    10-digit number. Add the country code for numbers outside India.
                  </span>
                  {errors.nominator_mobile && (
                    <span className="portal-error">{errors.nominator_mobile}</span>
                  )}
                </div>

                <div
                  id="field-wrap-nominator_relationship"
                  className="portal-form-span-2"
                >
                  <div
                    className="cap"
                    style={{
                      fontWeight: 500,
                      marginBottom: '8px',
                      color: '#0c4a21',
                    }}
                  >
                    Your relationship with the nominee{' '}
                    <span style={{ color: '#a61b1b' }}>*</span>
                  </div>
                  <div
                    className="portal-form-grid"
                    style={{ gap: '10px' }}
                    role="radiogroup"
                    aria-label="Relationship with the nominee"
                  >
                    {RELATIONSHIP_OPTIONS.map((opt) => {
                      const selected = formData.nominator_relationship === opt;
                      return (
                        <label
                          key={opt}
                          className={`portal-radio-card ${selected ? 'is-selected' : ''}`}
                          style={{ padding: '10px 14px' }}
                        >
                          <input
                            type="radio"
                            name="nominator_relationship"
                            value={opt}
                            checked={selected}
                            onChange={() => {
                              onChangeField('nominator_relationship', opt);
                              if (opt !== 'Other (please specify)') {
                                onChangeField('nominator_relationship_other', '');
                              }
                              setErrors((prev) => {
                                const next = { ...prev };
                                delete next.nominator_relationship;
                                delete next.nominator_relationship_other;
                                return next;
                              });
                              onSaveDraft();
                            }}
                          />
                          <span className="cap" style={{ color: '#1c2a20' }}>
                            {opt}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.nominator_relationship && (
                    <div className="portal-error" style={{ marginTop: '6px' }}>
                      {errors.nominator_relationship}
                    </div>
                  )}

                  {formData.nominator_relationship === 'Other (please specify)' && (
                    <div
                      id="field-wrap-nominator_relationship_other"
                      className={`fl ${
                        errors.nominator_relationship_other ? 'has-error' : ''
                      }`}
                      style={{ marginTop: '12px' }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: '8px',
                        }}
                      >
                        <label htmlFor="nominator_relationship_other">
                          PLEASE SPECIFY RELATIONSHIP *
                        </label>
                        <span className="portal-helper">
                          {(formData.nominator_relationship_other || '').length} / 100
                        </span>
                      </div>
                      <input
                        id="nominator_relationship_other"
                        type="text"
                        maxLength={100}
                        value={formData.nominator_relationship_other}
                        onChange={handleFieldChange('nominator_relationship_other')}
                        onBlur={handleBlurAutosave}
                      />
                      {errors.nominator_relationship_other && (
                        <span className="portal-error">
                          {errors.nominator_relationship_other}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div
                  id="field-wrap-nominee_aware"
                  className="portal-form-span-2"
                >
                  <div
                    className="cap"
                    style={{
                      fontWeight: 500,
                      marginBottom: '8px',
                      color: '#0c4a21',
                    }}
                  >
                    Is the nominee aware of this nomination?{' '}
                    <span style={{ color: '#a61b1b' }}>*</span>
                  </div>
                  <div
                    className="portal-option-list"
                    role="radiogroup"
                    aria-label="Nominee awareness"
                  >
                    {NOMINEE_AWARE_OPTIONS.map((opt) => {
                      const selected = formData.nominee_aware === opt;
                      return (
                        <label
                          key={opt}
                          className={`portal-radio-card ${selected ? 'is-selected' : ''}`}
                          style={{ padding: '10px 14px' }}
                        >
                          <input
                            type="radio"
                            name="nominee_aware"
                            value={opt}
                            checked={selected}
                            onChange={() => {
                              onChangeField('nominee_aware', opt);
                              setErrors((prev) => {
                                const next = { ...prev };
                                delete next.nominee_aware;
                                return next;
                              });
                              onSaveDraft();
                            }}
                          />
                          <span className="cap" style={{ color: '#1c2a20' }}>
                            {opt}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.nominee_aware && (
                    <div className="portal-error" style={{ marginTop: '6px' }}>
                      {errors.nominee_aware}
                    </div>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* B. ABOUT THE NOMINEE */}
          <section className="portal-card" aria-labelledby="section-b-heading">
            <h3 id="section-b-heading" className="h3" style={{ marginBottom: '4px' }}>
              B. ABOUT THE NOMINEE
            </h3>
            <p className="cap" style={{ margin: '0 0 18px 0', color: '#4f5557' }}>
              Nominating your own work? Enter your own details here.
            </p>

            <div className="portal-form-grid">
              <div id="field-wrap-nominee_kind">
                <div
                  className="cap"
                  style={{ fontWeight: 500, marginBottom: '8px', color: '#0c4a21' }}
                >
                  The nominee is <span style={{ color: '#a61b1b' }}>*</span>
                </div>
                <div
                  className="portal-option-list"
                  role="radiogroup"
                  aria-label="Nominee kind"
                >
                  {NOMINEE_KIND_OPTIONS.map((opt) => {
                    const selected = formData.nominee_kind === opt;
                    return (
                      <label
                        key={opt}
                        className={`portal-radio-card ${selected ? 'is-selected' : ''}`}
                        style={{ padding: '10px 14px' }}
                      >
                        <input
                          type="radio"
                          name="nominee_kind"
                          value={opt}
                          checked={selected}
                          onChange={() => {
                            onChangeField('nominee_kind', opt);
                            setErrors((prev) => {
                              const next = { ...prev };
                              delete next.nominee_kind;
                              return next;
                            });
                            onSaveDraft();
                          }}
                        />
                        <span className="cap" style={{ color: '#1c2a20' }}>
                          {opt}
                        </span>
                      </label>
                    );
                  })}
                </div>
                {errors.nominee_kind && (
                  <div className="portal-error" style={{ marginTop: '6px' }}>
                    {errors.nominee_kind}
                  </div>
                )}
              </div>

              <div
                id="field-wrap-nominee_profile"
                className={`fl ${errors.nominee_profile ? 'has-error' : ''}`}
              >
                <label htmlFor="nominee_profile">
                  WHICH BEST DESCRIBES THE NOMINEE? *
                </label>
                <select
                  id="nominee_profile"
                  value={formData.nominee_profile}
                  onChange={handleFieldChange('nominee_profile')}
                  onBlur={handleBlurAutosave}
                >
                  <option value="">Select</option>
                  {NOMINEE_PROFILE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.nominee_profile && (
                  <span className="portal-error">{errors.nominee_profile}</span>
                )}
              </div>

              <div
                id="field-wrap-nominee_name"
                className={`fl ${errors.nominee_name ? 'has-error' : ''}`}
              >
                <label htmlFor="nominee_name">NAME OF THE NOMINEE *</label>
                <input
                  id="nominee_name"
                  type="text"
                  value={formData.nominee_name}
                  onChange={handleFieldChange('nominee_name')}
                  onBlur={handleBlurAutosave}
                />
                <span className="portal-helper">
                  Individual, team lead and team, or institution.
                </span>
                {errors.nominee_name && (
                  <span className="portal-error">{errors.nominee_name}</span>
                )}
              </div>

              <div
                id="field-wrap-nominee_organisation"
                className={`fl ${errors.nominee_organisation ? 'has-error' : ''}`}
              >
                <label htmlFor="nominee_organisation">
                  ORGANISATION OR INSTITUTION {isGrassroots ? '(optional)' : '*'}
                </label>
                <input
                  id="nominee_organisation"
                  type="text"
                  value={formData.nominee_organisation}
                  onChange={handleFieldChange('nominee_organisation')}
                  onBlur={handleBlurAutosave}
                />
                <span className="portal-helper">
                  Write &ldquo;Independent&rdquo; if not applicable.
                </span>
                {errors.nominee_organisation && (
                  <span className="portal-error">
                    {errors.nominee_organisation}
                  </span>
                )}
              </div>

              <div className="fl">
                <label htmlFor="nominee_designation">
                  DESIGNATION OR ROLE (optional)
                </label>
                <input
                  id="nominee_designation"
                  type="text"
                  value={formData.nominee_designation}
                  onChange={handleFieldChange('nominee_designation')}
                  onBlur={handleBlurAutosave}
                />
              </div>

              <div
                id="field-wrap-nominee_city"
                className={`fl ${errors.nominee_city ? 'has-error' : ''}`}
              >
                <label htmlFor="nominee_city">CITY, TOWN OR VILLAGE *</label>
                <input
                  id="nominee_city"
                  type="text"
                  value={formData.nominee_city}
                  onChange={handleFieldChange('nominee_city')}
                  onBlur={handleBlurAutosave}
                />
                {errors.nominee_city && (
                  <span className="portal-error">{errors.nominee_city}</span>
                )}
              </div>

              <div
                id="field-wrap-nominee_district"
                className={`fl ${errors.nominee_district ? 'has-error' : ''}`}
              >
                <label htmlFor="nominee_district">DISTRICT *</label>
                <input
                  id="nominee_district"
                  type="text"
                  value={formData.nominee_district}
                  onChange={handleFieldChange('nominee_district')}
                  onBlur={handleBlurAutosave}
                />
                {errors.nominee_district && (
                  <span className="portal-error">{errors.nominee_district}</span>
                )}
              </div>

              <div
                id="field-wrap-nominee_state"
                className={`fl ${errors.nominee_state ? 'has-error' : ''}`}
              >
                <label htmlFor="nominee_state">STATE OR UNION TERRITORY *</label>
                <select
                  id="nominee_state"
                  value={formData.nominee_state}
                  onChange={handleFieldChange('nominee_state')}
                  onBlur={handleBlurAutosave}
                >
                  <option value="">Select</option>
                  {INDIAN_STATES_AND_UTS.map((stateName) => (
                    <option key={stateName} value={stateName}>
                      {stateName}
                    </option>
                  ))}
                </select>
                {errors.nominee_state && (
                  <span className="portal-error">{errors.nominee_state}</span>
                )}
              </div>

              <div
                id="field-wrap-nominee_email"
                className={`fl ${errors.nominee_email ? 'has-error' : ''}`}
              >
                <label htmlFor="nominee_email">
                  EMAIL ADDRESS OF THE NOMINEE *
                </label>
                <input
                  id="nominee_email"
                  type="email"
                  placeholder="name@example.org"
                  value={formData.nominee_email}
                  onChange={handleFieldChange('nominee_email')}
                  onBlur={handleBlurAutosave}
                />
                {errors.nominee_email && (
                  <span className="portal-error">{errors.nominee_email}</span>
                )}
              </div>

              <div
                id="field-wrap-nominee_mobile"
                className={`fl ${errors.nominee_mobile ? 'has-error' : ''}`}
              >
                <label htmlFor="nominee_mobile">MOBILE NUMBER OF THE NOMINEE</label>
                <input
                  id="nominee_mobile"
                  type="tel"
                  placeholder="98765 43210"
                  value={formData.nominee_mobile}
                  onChange={handleFieldChange('nominee_mobile')}
                  onBlur={handleBlurAutosave}
                />
                <span className="portal-helper">
                  10-digit number. Add the country code for numbers outside India.
                </span>
                {errors.nominee_mobile && (
                  <span className="portal-error">{errors.nominee_mobile}</span>
                )}
              </div>

              <div
                id="field-wrap-nominee_website"
                className={`fl portal-form-span-2 ${
                  errors.nominee_website ? 'has-error' : ''
                }`}
              >
                <label htmlFor="nominee_website">
                  WEBSITE OR SOCIAL MEDIA PAGE (optional)
                </label>
                <input
                  id="nominee_website"
                  type="url"
                  placeholder="https://"
                  value={formData.nominee_website}
                  onChange={handleFieldChange('nominee_website')}
                  onBlur={handleBlurAutosave}
                />
                {errors.nominee_website && (
                  <span className="portal-error">{errors.nominee_website}</span>
                )}
              </div>
            </div>
          </section>

          {/* C. THE WORK */}
          <section className="portal-card" aria-labelledby="section-c-heading">
            <h3 id="section-c-heading" className="h3" style={{ marginBottom: '4px' }}>
              C. THE WORK
            </h3>
            <p className="cap" style={{ margin: '0 0 18px 0', color: '#4f5557' }}>
              Describe the work in plain language.
            </p>

            <div className="portal-form-grid">
              <div
                id="field-wrap-work_title"
                className={`fl portal-form-span-2 ${
                  errors.work_title ? 'has-error' : ''
                }`}
              >
                <label htmlFor="work_title">TITLE OF THE WORK *</label>
                <input
                  id="work_title"
                  type="text"
                  value={formData.work_title}
                  onChange={handleFieldChange('work_title')}
                  onBlur={handleBlurAutosave}
                />
                <span className="portal-helper">
                  One line. Example: &ldquo;Year-round hydroponic fodder for 1,200
                  cattle in Banaskantha&rdquo;.
                </span>
                {errors.work_title && (
                  <span className="portal-error">{errors.work_title}</span>
                )}
              </div>

              <div
                id="field-wrap-work_problem"
                className={`fl portal-form-span-2 ${
                  errors.work_problem ? 'has-error' : ''
                }`}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '8px',
                    flexWrap: 'wrap',
                  }}
                >
                  <label htmlFor="work_problem">
                    WHAT PROBLEM DOES THE WORK ADDRESS? *
                  </label>
                  <span className="portal-helper">
                    {formData.work_problem.length} / 1000
                  </span>
                </div>
                <textarea
                  id="work_problem"
                  rows={4}
                  maxLength={1000}
                  value={formData.work_problem}
                  onChange={handleFieldChange('work_problem')}
                  onBlur={handleBlurAutosave}
                />
                <span className="portal-helper">
                  Who faced it, how serious it was, why it mattered for cattle.
                  About 150 words.
                </span>
                {errors.work_problem && (
                  <span className="portal-error">{errors.work_problem}</span>
                )}
              </div>

              <div
                id="field-wrap-work_done"
                className={`fl portal-form-span-2 ${
                  errors.work_done ? 'has-error' : ''
                }`}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '8px',
                    flexWrap: 'wrap',
                  }}
                >
                  <label htmlFor="work_done">WHAT WAS DONE? *</label>
                  <span className="portal-helper">
                    {formData.work_done.length} / 1600
                  </span>
                </div>
                <textarea
                  id="work_done"
                  rows={5}
                  maxLength={1600}
                  value={formData.work_done}
                  onChange={handleFieldChange('work_done')}
                  onBlur={handleBlurAutosave}
                />
                <span className="portal-helper">
                  The approach, technology or practice, and how it was put into
                  use. About 250 words.
                </span>
                {errors.work_done && (
                  <span className="portal-error">{errors.work_done}</span>
                )}
              </div>

              <div
                id="field-wrap-work_duration"
                className={`fl ${errors.work_duration ? 'has-error' : ''}`}
              >
                <label htmlFor="work_duration">
                  HOW LONG HAS THE WORK BEEN IN USE IN THE FIELD? *
                </label>
                <select
                  id="work_duration"
                  value={formData.work_duration}
                  onChange={handleFieldChange('work_duration')}
                  onBlur={handleBlurAutosave}
                >
                  <option value="">Select</option>
                  {WORK_DURATION_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.work_duration && (
                  <span className="portal-error">{errors.work_duration}</span>
                )}
              </div>

              <div
                id="field-wrap-work_geography"
                className={`fl ${errors.work_geography ? 'has-error' : ''}`}
              >
                <label htmlFor="work_geography">
                  WHERE HAS THE WORK BEEN CARRIED OUT? *
                </label>
                <input
                  id="work_geography"
                  type="text"
                  value={formData.work_geography}
                  onChange={handleFieldChange('work_geography')}
                  onBlur={handleBlurAutosave}
                />
                <span className="portal-helper">
                  Districts and states, and the number of farms, gaushalas or
                  villages.
                </span>
                {errors.work_geography && (
                  <span className="portal-error">{errors.work_geography}</span>
                )}
              </div>
            </div>
          </section>

          {/* D. RESULTS AND EVIDENCE */}
          <section className="portal-card" aria-labelledby="section-d-heading">
            <h3 id="section-d-heading" className="h3" style={{ marginBottom: '4px' }}>
              D. RESULTS AND EVIDENCE
            </h3>
            <p className="cap" style={{ margin: '0 0 18px 0', color: '#4f5557' }}>
              Scored out of 100: Impact 40, Originality 25, Scale and reach 20,
              Evidence 15.
            </p>

            <div className="portal-form-grid">
              <div
                id="field-wrap-result_cattle_count"
                className={`fl ${errors.result_cattle_count ? 'has-error' : ''}`}
              >
                <label htmlFor="result_cattle_count">
                  APPROXIMATE NUMBER OF CATTLE THAT BENEFITED *
                </label>
                <input
                  id="result_cattle_count"
                  type="text"
                  inputMode="numeric"
                  placeholder="0"
                  value={formData.result_cattle_count}
                  onChange={handleWholeNumberChange('result_cattle_count')}
                  onBlur={handleBlurAutosave}
                />
                <span className="portal-helper">Whole number, best estimate.</span>
                {errors.result_cattle_count && (
                  <span className="portal-error">
                    {errors.result_cattle_count}
                  </span>
                )}
              </div>

              <div
                id="field-wrap-result_beneficiary_count"
                className={`fl ${
                  errors.result_beneficiary_count ? 'has-error' : ''
                }`}
              >
                <label htmlFor="result_beneficiary_count">
                  FARMERS, GAUSHALAS OR INSTITUTIONS THAT BENEFITED *
                </label>
                <input
                  id="result_beneficiary_count"
                  type="text"
                  inputMode="numeric"
                  placeholder="0"
                  value={formData.result_beneficiary_count}
                  onChange={handleWholeNumberChange('result_beneficiary_count')}
                  onBlur={handleBlurAutosave}
                />
                <span className="portal-helper">
                  Whole number. Enter 0 if not applicable.
                </span>
                {errors.result_beneficiary_count && (
                  <span className="portal-error">
                    {errors.result_beneficiary_count}
                  </span>
                )}
              </div>

              <div
                id="field-wrap-result_impact"
                className={`fl portal-form-span-2 ${
                  errors.result_impact ? 'has-error' : ''
                }`}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '8px',
                    flexWrap: 'wrap',
                  }}
                >
                  <label htmlFor="result_impact">
                    IMPACT: WHAT IMPROVED FOR CATTLE? *
                  </label>
                  <span className="portal-helper">
                    {formData.result_impact.length} / 1600
                  </span>
                </div>
                <textarea
                  id="result_impact"
                  rows={5}
                  maxLength={1600}
                  value={formData.result_impact}
                  onChange={handleFieldChange('result_impact')}
                  onBlur={handleBlurAutosave}
                />
                <span className="portal-helper">
                  Results with numbers, before and after: mortality, fertility,
                  milk yield, fodder secured, cost saved. About 250 words.
                </span>
                {errors.result_impact && (
                  <span className="portal-error">{errors.result_impact}</span>
                )}
              </div>

              <div
                id="field-wrap-result_originality"
                className={`fl portal-form-span-2 ${
                  errors.result_originality ? 'has-error' : ''
                }`}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '8px',
                    flexWrap: 'wrap',
                  }}
                >
                  <label htmlFor="result_originality">
                    ORIGINALITY: WHAT IS NEW OR DISTINCTIVE?{' '}
                    {isGrassroots ? '(optional)' : '*'}
                  </label>
                  <span className="portal-helper">
                    {formData.result_originality.length} / 800
                  </span>
                </div>
                <textarea
                  id="result_originality"
                  rows={3}
                  maxLength={800}
                  value={formData.result_originality}
                  onChange={handleFieldChange('result_originality')}
                  onBlur={handleBlurAutosave}
                />
                <span className="portal-helper">About 120 words.</span>
                {errors.result_originality && (
                  <span className="portal-error">
                    {errors.result_originality}
                  </span>
                )}
              </div>

              <div
                id="field-wrap-result_scale"
                className={`fl portal-form-span-2 ${
                  errors.result_scale ? 'has-error' : ''
                }`}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '8px',
                    flexWrap: 'wrap',
                  }}
                >
                  <label htmlFor="result_scale">
                    SCALE AND REACH: CAN THE WORK REACH MORE FARMS OR REGIONS?{' '}
                    {isGrassroots ? '(optional)' : '*'}
                  </label>
                  <span className="portal-helper">
                    {formData.result_scale.length} / 800
                  </span>
                </div>
                <textarea
                  id="result_scale"
                  rows={3}
                  maxLength={800}
                  value={formData.result_scale}
                  onChange={handleFieldChange('result_scale')}
                  onBlur={handleBlurAutosave}
                />
                <span className="portal-helper">
                  Cost per animal or farm, what replication needs, plans to
                  expand. About 120 words.
                </span>
                {errors.result_scale && (
                  <span className="portal-error">{errors.result_scale}</span>
                )}
              </div>

              <div
                id="field-wrap-result_evidence"
                className={`fl portal-form-span-2 ${
                  errors.result_evidence ? 'has-error' : ''
                }`}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '8px',
                    flexWrap: 'wrap',
                  }}
                >
                  <label htmlFor="result_evidence">
                    EVIDENCE: WHAT SUPPORTS THESE CLAIMS?{' '}
                    {isGrassroots ? '(optional)' : '*'}
                  </label>
                  <span className="portal-helper">
                    {formData.result_evidence.length} / 800
                  </span>
                </div>
                <textarea
                  id="result_evidence"
                  rows={3}
                  maxLength={800}
                  value={formData.result_evidence}
                  onChange={handleFieldChange('result_evidence')}
                  onBlur={handleBlurAutosave}
                />
                <span className="portal-helper">
                  Data, publications, patents, government recognition, audits,
                  media, third-party evaluations. About 120 words.
                </span>
                {errors.result_evidence && (
                  <span className="portal-error">{errors.result_evidence}</span>
                )}
              </div>

              <div className="fl portal-form-span-2">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '8px',
                    flexWrap: 'wrap',
                  }}
                >
                  <label htmlFor="result_prior_awards">
                    PREVIOUS AWARDS OR RECOGNITION FOR THIS WORK (optional)
                  </label>
                  <span className="portal-helper">
                    {formData.result_prior_awards.length} / 800
                  </span>
                </div>
                <textarea
                  id="result_prior_awards"
                  rows={3}
                  maxLength={800}
                  value={formData.result_prior_awards}
                  onChange={handleFieldChange('result_prior_awards')}
                  onBlur={handleBlurAutosave}
                />
              </div>
            </div>
          </section>

          {/* E. REFERENCES */}
          <section className="portal-card" aria-labelledby="section-e-heading">
            <h3 id="section-e-heading" className="h3" style={{ marginBottom: '4px' }}>
              E. REFERENCES
            </h3>
            <p className="cap" style={{ margin: '0 0 18px 0', color: '#4f5557' }}>
              Two people who know the work first-hand. Not relatives of the
              nominee. The nominator may be one of them.
              {isGrassroots
                ? ' (For short entries, Reference 2 is optional.)'
                : ''}
            </p>

            <div className="portal-form-grid">
              <div
                id="field-wrap-ref1_name"
                className={`fl ${errors.ref1_name ? 'has-error' : ''}`}
              >
                <label htmlFor="ref1_name">REFERENCE 1: NAME *</label>
                <input
                  id="ref1_name"
                  type="text"
                  value={formData.ref1_name}
                  onChange={handleFieldChange('ref1_name')}
                  onBlur={handleBlurAutosave}
                />
                {errors.ref1_name && (
                  <span className="portal-error">{errors.ref1_name}</span>
                )}
              </div>

              <div
                id="field-wrap-ref1_designation_org"
                className={`fl ${
                  errors.ref1_designation_org ? 'has-error' : ''
                }`}
              >
                <label htmlFor="ref1_designation_org">
                  REFERENCE 1: DESIGNATION AND ORGANISATION *
                </label>
                <input
                  id="ref1_designation_org"
                  type="text"
                  value={formData.ref1_designation_org}
                  onChange={handleFieldChange('ref1_designation_org')}
                  onBlur={handleBlurAutosave}
                />
                {errors.ref1_designation_org && (
                  <span className="portal-error">
                    {errors.ref1_designation_org}
                  </span>
                )}
              </div>

              <div
                id="field-wrap-ref1_email"
                className={`fl ${errors.ref1_email ? 'has-error' : ''}`}
              >
                <label htmlFor="ref1_email">REFERENCE 1: EMAIL ADDRESS *</label>
                <input
                  id="ref1_email"
                  type="email"
                  placeholder="name@example.org"
                  value={formData.ref1_email}
                  onChange={handleFieldChange('ref1_email')}
                  onBlur={handleBlurAutosave}
                />
                {errors.ref1_email && (
                  <span className="portal-error">{errors.ref1_email}</span>
                )}
              </div>

              <div
                id="field-wrap-ref1_mobile"
                className={`fl ${errors.ref1_mobile ? 'has-error' : ''}`}
              >
                <label htmlFor="ref1_mobile">REFERENCE 1: MOBILE NUMBER</label>
                <input
                  id="ref1_mobile"
                  type="tel"
                  placeholder="98765 43210"
                  value={formData.ref1_mobile}
                  onChange={handleFieldChange('ref1_mobile')}
                  onBlur={handleBlurAutosave}
                />
                {errors.ref1_mobile && (
                  <span className="portal-error">{errors.ref1_mobile}</span>
                )}
              </div>

              <div
                className="portal-form-span-2"
                style={{ borderTop: '1px solid #d9d6ca', margin: '4px 0' }}
              />

              <div
                id="field-wrap-ref2_name"
                className={`fl ${errors.ref2_name ? 'has-error' : ''}`}
              >
                <label htmlFor="ref2_name">
                  REFERENCE 2: NAME {isGrassroots ? '(optional)' : '*'}
                </label>
                <input
                  id="ref2_name"
                  type="text"
                  value={formData.ref2_name}
                  onChange={handleFieldChange('ref2_name')}
                  onBlur={handleBlurAutosave}
                />
                {errors.ref2_name && (
                  <span className="portal-error">{errors.ref2_name}</span>
                )}
              </div>

              <div
                id="field-wrap-ref2_designation_org"
                className={`fl ${
                  errors.ref2_designation_org ? 'has-error' : ''
                }`}
              >
                <label htmlFor="ref2_designation_org">
                  REFERENCE 2: DESIGNATION AND ORGANISATION{' '}
                  {isGrassroots ? '(optional)' : '*'}
                </label>
                <input
                  id="ref2_designation_org"
                  type="text"
                  value={formData.ref2_designation_org}
                  onChange={handleFieldChange('ref2_designation_org')}
                  onBlur={handleBlurAutosave}
                />
                {errors.ref2_designation_org && (
                  <span className="portal-error">
                    {errors.ref2_designation_org}
                  </span>
                )}
              </div>

              <div
                id="field-wrap-ref2_email"
                className={`fl ${errors.ref2_email ? 'has-error' : ''}`}
              >
                <label htmlFor="ref2_email">
                  REFERENCE 2: EMAIL ADDRESS {isGrassroots ? '(optional)' : '*'}
                </label>
                <input
                  id="ref2_email"
                  type="email"
                  placeholder="name@example.org"
                  value={formData.ref2_email}
                  onChange={handleFieldChange('ref2_email')}
                  onBlur={handleBlurAutosave}
                />
                {errors.ref2_email && (
                  <span className="portal-error">{errors.ref2_email}</span>
                )}
              </div>

              <div
                id="field-wrap-ref2_mobile"
                className={`fl ${errors.ref2_mobile ? 'has-error' : ''}`}
              >
                <label htmlFor="ref2_mobile">
                  REFERENCE 2: MOBILE NUMBER {isGrassroots ? '(optional)' : '*'}
                </label>
                <input
                  id="ref2_mobile"
                  type="tel"
                  placeholder="98765 43210"
                  value={formData.ref2_mobile}
                  onChange={handleFieldChange('ref2_mobile')}
                  onBlur={handleBlurAutosave}
                />
                {errors.ref2_mobile && (
                  <span className="portal-error">{errors.ref2_mobile}</span>
                )}
              </div>
            </div>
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
