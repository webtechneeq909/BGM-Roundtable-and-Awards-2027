import { WIZARD_STEPS } from '../../data/nominationWizardData';

export function WizardStepper({ currentStep, onStepSelect, isLocked }) {
  const activeStepMeta =
    WIZARD_STEPS.find((step) => step.number === currentStep) || WIZARD_STEPS[0];

  return (
    <section className="portal-stepper-band portal-no-print" aria-label="Nomination progress">
      <div className="wrap">
        <ol className="portal-stepper-list">
          {WIZARD_STEPS.map((step) => {
            const isCompleted = step.number < currentStep;
            const isActive = step.number === currentStep;
            const statusClass = isCompleted
              ? 'is-completed'
              : isActive
                ? 'is-active'
                : 'is-upcoming';

            const canNavigateBack =
              !isLocked &&
              isCompleted &&
              step.number >= 2 &&
              typeof onStepSelect === 'function';

            return (
              <li
                key={step.number}
                className={`portal-step-item ${statusClass}`}
                aria-current={isActive ? 'step' : undefined}
              >
                <button
                  type="button"
                  className="portal-step-btn"
                  disabled={!canNavigateBack}
                  onClick={() => canNavigateBack && onStepSelect(step.number)}
                  title={
                    canNavigateBack
                      ? `Return to Step ${step.number}: ${step.shortLabel}`
                      : undefined
                  }
                >
                  <span className="portal-step-badge" aria-hidden="true">
                    {isCompleted ? '✓' : step.number}
                  </span>
                  <span className="portal-step-label">{step.shortLabel}</span>
                </button>
              </li>
            );
          })}
        </ol>

        <div>
          <div className="eb" style={{ color: '#007a00', marginBottom: '6px' }}>
            {activeStepMeta.eyebrow}
          </div>
          <h2 className="h2">{activeStepMeta.title}</h2>
          {activeStepMeta.subtitle && (
            <p
              className="cap"
              style={{
                margin: '10px 0 0 0',
                color: '#1c2a20',
                maxWidth: '720px',
                fontSize: '17px',
              }}
            >
              {activeStepMeta.subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
