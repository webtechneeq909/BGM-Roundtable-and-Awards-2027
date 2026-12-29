import { useState } from 'react';
import { APPLICATION_STEPS, DURATION_OPTIONS } from '../../data/portalData';

const INITIAL_WORK_STEP = {
  title: '',
  problem: '',
  solution: '',
  duration: DURATION_OPTIONS[0],
  locations: '',
};

function getStepBorderColor(status) {
  if (status === 'completed') return '#007a00';
  if (status === 'active') return '#e9a800';
  return '#d9d6ca';
}

export function EntryFormSection() {
  const [workForm, setWorkForm] = useState(INITIAL_WORK_STEP);
  const [savedTime, setSavedTime] = useState('');
  const [stepNotice, setStepNotice] = useState('');

  const handleChange = (field) => (event) => {
    setWorkForm((prev) => ({ ...prev, [field]: event.target.value }));
    if (stepNotice) setStepNotice('');
  };

  const handleSaveDraft = () => {
    const formatted = new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    });
    setSavedTime(formatted);
    setStepNotice(`Draft BGM27-0142 saved at ${formatted}.`);
  };

  return (
    <section className="sec" id="entry" style={{ background: '#f6f2dc' }}>
      <div
        className="wrap"
        style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '16px',
          }}
        >
          <div>
            <div className="eb" style={{ color: '#007a00' }}>
              Entry BGM27-0142 | Cattle Health and Welfare Award
            </div>
            <h2 className="h2" style={{ marginTop: '8px' }}>
              Tell us about the work
            </h2>
          </div>
          <div className="cap" style={{ color: '#4f5557' }}>
            Draft saved automatically at{' '}
            <span className={savedTime ? undefined : 'pend'}>
              {savedTime || '[time]'}
            </span>
          </div>
        </div>

        <ol
          style={{
            listStyle: 'none',
            margin: 0,
            padding: 0,
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
          }}
        >
          {APPLICATION_STEPS.map((item) => (
            <li
              key={item.step}
              style={{
                flex: '1 1 0',
                minWidth: '120px',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                paddingTop: '10px',
                borderTop: `5px solid ${getStepBorderColor(item.status)}`,
              }}
            >
              <span
                className="eb"
                style={{
                  fontSize: '13px',
                  color: item.status === 'upcoming' ? '#4f5557' : '#007a00',
                }}
              >
                {item.step}
              </span>
              <span
                className="cap"
                style={{ fontWeight: item.status === 'active' ? 600 : 400 }}
              >
                {item.label}
              </span>
            </li>
          ))}
        </ol>

        <form
          aria-label="Entry step 4, the work"
          onSubmit={(event) => event.preventDefault()}
          className="card-pad-form"
          style={{
            background: '#ffffff',
            border: '1px solid #d9d6ca',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <div className="fl">
            <label htmlFor="w1">Title of the work</label>
            <input
              id="w1"
              type="text"
              value={workForm.title}
              onChange={handleChange('title')}
            />
          </div>

          <div className="fl">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: '8px',
                flexWrap: 'wrap',
              }}
            >
              <label htmlFor="w2">
                What problem did you set out to solve? (up to 1,000 characters)
              </label>
              <span className="cap" style={{ color: '#4f5557' }}>
                {workForm.problem.length} / 1,000
              </span>
            </div>
            <textarea
              id="w2"
              rows={4}
              maxLength={1000}
              value={workForm.problem}
              onChange={handleChange('problem')}
            />
          </div>

          <div className="fl">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: '8px',
                flexWrap: 'wrap',
              }}
            >
              <label htmlFor="w3">
                What did you do? (up to 1,600 characters)
              </label>
              <span className="cap" style={{ color: '#4f5557' }}>
                {workForm.solution.length} / 1,600
              </span>
            </div>
            <textarea
              id="w3"
              rows={4}
              maxLength={1600}
              value={workForm.solution}
              onChange={handleChange('solution')}
            />
          </div>

          <div className="fl">
            <label htmlFor="w4">
              How long has it been in use in the field?
            </label>
            <select
              id="w4"
              value={workForm.duration}
              onChange={handleChange('duration')}
            >
              {DURATION_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="fl">
            <label htmlFor="w5">
              Where is it in use? (states or districts)
            </label>
            <input
              id="w5"
              type="text"
              value={workForm.locations}
              onChange={handleChange('locations')}
            />
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              justifyContent: 'space-between',
              marginTop: '8px',
            }}
          >
            <button
              type="button"
              className="btn bl"
              style={{ background: 'transparent', cursor: 'pointer' }}
              onClick={() =>
                setStepNotice('Step 3 (Category) is saved and ready.')
              }
            >
              Back
            </button>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn bl"
                style={{ background: 'transparent', cursor: 'pointer' }}
                onClick={handleSaveDraft}
              >
                Save draft
              </button>
              <button
                type="button"
                className="btn bp"
                style={{ border: 0, cursor: 'pointer' }}
                onClick={() => {
                  handleSaveDraft();
                  setStepNotice(
                    'Step 4 saved. Step 5 (Results and evidence) opens in the live submission portal.'
                  );
                }}
              >
                Next: Results and evidence
              </button>
            </div>
          </div>

          {stepNotice && (
            <p
              className="cap"
              role="status"
              style={{
                margin: 0,
                padding: '10px 14px',
                background: '#f6f2dc',
                borderLeft: '4px solid #007a00',
                color: '#1c2a20',
              }}
            >
              {stepNotice}
            </p>
          )}
        </form>

        <p className="cap" style={{ margin: 0, color: '#4f5557' }}>
          Step 6 takes uploads straight into the entry: PDF, JPG or PNG up to{' '}
          <span className="pend">[10 MB]</span> each, plus an optional video
          link.
        </p>
      </div>
    </section>
  );
}
