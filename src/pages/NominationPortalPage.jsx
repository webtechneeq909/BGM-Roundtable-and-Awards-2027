import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { PortalTopBanner } from '../components/portal/PortalTopBanner';
import { WizardStepper } from '../components/portal/WizardStepper';
import { Step1Register } from '../components/portal/steps/Step1Register';
import { Step2Category } from '../components/portal/steps/Step2Category';
import { Step3YourEntry } from '../components/portal/steps/Step3YourEntry';
import { Step4Documents } from '../components/portal/steps/Step4Documents';
import { Step5Review } from '../components/portal/steps/Step5Review';
import { Step6Confirmation } from '../components/portal/steps/Step6Confirmation';
import {
  createInitialFormData,
  generateUniqueDraftId,
  getCategoryDetails,
} from '../data/nominationWizardData';
import '../styles/portal.css';
import {
  PORTAL_STORAGE_KEY,
  loadPortalStorageState,
} from '../utils/portalAuthStorage';
import {
  apiFetchNominations,
  apiLogoutUser,
  apiSaveDraft,
  apiSubmitNomination,
} from '../utils/portalApi';

function formatSavedTime(date = new Date()) {
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

function formatSubmittedIst(date = new Date()) {
  const formatted = date.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
  return `${formatted} IST`;
}

export function NominationPortalPage({ authMode = 'both' }) {
  const navigate = useNavigate();
  const [initialCache] = useState(() => loadPortalStorageState());

  const [registeredAccounts, setRegisteredAccounts] = useState(
    () => initialCache?.registeredAccounts || []
  );
  const [user, setUser] = useState(() => initialCache?.user || null);
  const [currentStep, setCurrentStep] = useState(() => {
    if (initialCache?.user?.verified && initialCache?.currentStep >= 2) {
      return Math.min(Math.max(initialCache.currentStep, 1), 6);
    }
    return 1;
  });
  const [formData, setFormData] = useState(() => {
    const cached = initialCache?.formData;
    if (!cached || cached.draftEntryId === 'BGM27-DRAFT-0042') {
      return createInitialFormData();
    }
    return cached;
  });
  const formDataRef = useRef(formData);
  const [savedEntries, setSavedEntries] = useState(
    () => initialCache?.savedEntries || []
  );
  const [lastSavedAt, setLastSavedAt] = useState(
    () => initialCache?.lastSavedAt || ''
  );
  const [myEntriesOpen, setMyEntriesOpen] = useState(false);
  const [syncError, setSyncError] = useState('');

  const mapNominationDoc = useCallback((doc) => {
    const base =
      doc?.formData && typeof doc.formData === 'object' ? doc.formData : {};
    return {
      ...base,
      draftEntryId: doc.draftEntryId || base.draftEntryId,
      entryId: doc.entryId || base.entryId || '',
      entry_track: doc.entry_track || base.entry_track || 'main',
      category: doc.category || base.category || '',
      status: doc.status || base.status || 'Draft saved',
      lastEditedStep: doc.lastEditedStep || base.lastEditedStep || 2,
      submittedAtIst: doc.submittedAtIst || base.submittedAtIst || '',
    };
  }, []);

  const persistPortalState = useCallback(
    (overrides = {}) => {
      const payload = {
        registeredAccounts,
        user,
        currentStep,
        formData,
        savedEntries,
        lastSavedAt,
        ...overrides,
      };
      try {
        window.localStorage.setItem(PORTAL_STORAGE_KEY, JSON.stringify(payload));
      } catch {
        // Ignore storage quota errors
      }
    },
    [registeredAccounts, user, currentStep, formData, savedEntries, lastSavedAt]
  );

  useEffect(() => {
    const email = user?.acc_email;
    if (!email) return undefined;
    let active = true;
    apiFetchNominations(email)
      .then(({ nominations }) => {
        if (!active) return;
        const mapped = (nominations || []).map(mapNominationDoc);
        setSavedEntries(mapped);
        setSyncError('');
      })
      .catch((err) => {
        if (!active) return;
        if (err?.status === 401) {
          setUser(null);
          setCurrentStep(1);
          setSavedEntries([]);
          if (authMode !== 'register' && authMode !== 'login') {
            navigate('/login', { replace: true });
          }
          return;
        }
        setSyncError(
          err.message || 'Unable to sync nominations from MongoDB right now.'
        );
      });
    return () => {
      active = false;
    };
  }, [user?.acc_email, mapNominationDoc, authMode, navigate]);

  useEffect(() => {
    persistPortalState();
  }, [persistPortalState]);

  useEffect(() => {
    const handleStorageSync = (event) => {
      if (event.key !== PORTAL_STORAGE_KEY || !event.newValue) return;
      const latest = loadPortalStorageState();
      if (latest?.registeredAccounts) {
        setRegisteredAccounts(latest.registeredAccounts);
      }
      if ('user' in (latest || {})) {
        setUser(latest.user || null);
      }
    };
    window.addEventListener('storage', handleStorageSync);
    return () => window.removeEventListener('storage', handleStorageSync);
  }, []);

  const goToStep = (nextStep) => {
    setCurrentStep(nextStep);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const upsertSavedEntry = (entryData, entriesList) => {
    const idx = entriesList.findIndex(
      (item) => item.draftEntryId === entryData.draftEntryId
    );
    if (idx === -1) {
      return [entryData, ...entriesList];
    }
    const updated = [...entriesList];
    updated[idx] = entryData;
    return updated;
  };

  const handleSaveDraft = useCallback(
    (stepOverride) => {
      const timeString = formatSavedTime();
      const latestEntry = formDataRef.current;
      const updatedEntry = {
        ...latestEntry,
        status: latestEntry.status === 'Submitted' ? 'Submitted' : 'Draft saved',
        lastEditedStep: stepOverride || currentStep,
        updatedAt: timeString,
      };
      formDataRef.current = updatedEntry;
      setFormData(updatedEntry);
      setSavedEntries((prev) => upsertSavedEntry(updatedEntry, prev));
      setLastSavedAt(timeString);

      if (user?.acc_email && updatedEntry.status !== 'Submitted') {
        apiSaveDraft({
          draftEntryId: updatedEntry.draftEntryId,
          userEmail: user.acc_email,
          entry_track: updatedEntry.entry_track || 'main',
          category: updatedEntry.category || '',
          lastEditedStep: updatedEntry.lastEditedStep,
          formData: updatedEntry,
        })
          .then(({ nomination }) => {
            if (nomination) {
              setSavedEntries((prev) =>
                upsertSavedEntry(mapNominationDoc(nomination), prev)
              );
            }
            setSyncError('');
          })
          .catch((err) => {
            setSyncError(
              err.message || 'Draft saved locally, but failed to sync to MongoDB.'
            );
          });
      }

      return timeString;
    },
    [currentStep, user?.acc_email, mapNominationDoc]
  );

  const handleChangeField = useCallback((field, value) => {
    const next = { ...formDataRef.current, [field]: value };
    formDataRef.current = next;
    setFormData(next);
  }, []);

  const isAuthOnlyView = authMode === 'register' || authMode === 'login';
  const activeStep = isAuthOnlyView ? 1 : currentStep;

  const handleRegisterVerified = (verifiedUser) => {
    const filtered = registeredAccounts.filter(
      (acc) =>
        acc.acc_email.toLowerCase() !== verifiedUser.acc_email.toLowerCase()
    );
    const updatedAccounts = [...filtered, verifiedUser];
    const timeString = formatSavedTime();

    setRegisteredAccounts(updatedAccounts);
    setLastSavedAt(timeString);
    persistPortalState({
      registeredAccounts: updatedAccounts,
      lastSavedAt: timeString,
    });

    navigate('/login', {
      state: {
        prefillEmail: verifiedUser.acc_email,
        registeredMessage: `Registration complete! ${verifiedUser.acc_email} is verified. Please log in with your email and password to continue.`,
      },
    });
  };

  const handleLoginSuccess = (matchedUser) => {
    const prevUserEmail = (user?.acc_email || '').toLowerCase();
    const nextUserEmail = (matchedUser?.acc_email || '').toLowerCase();
    const isDifferentUser = prevUserEmail && prevUserEmail !== nextUserEmail;
    const isLegacyDraftId =
      formDataRef.current?.draftEntryId === 'BGM27-DRAFT-0042';

    let nextFormData = formDataRef.current;
    let nextSavedEntries = savedEntries;
    if (isDifferentUser || isLegacyDraftId) {
      nextFormData = {
        ...(isDifferentUser ? createInitialFormData() : formDataRef.current),
        draftEntryId: generateUniqueDraftId(),
      };
      formDataRef.current = nextFormData;
      setFormData(nextFormData);
      if (isDifferentUser) {
        nextSavedEntries = [];
        setSavedEntries([]);
      }
    }

    setUser(matchedUser);
    const timeString = formatSavedTime();
    setLastSavedAt(timeString);
    setSyncError('');
    setCurrentStep(2);
    persistPortalState({
      user: matchedUser,
      formData: nextFormData,
      savedEntries: nextSavedEntries,
      currentStep: 2,
      lastSavedAt: timeString,
    });
    if (authMode === 'login' || authMode === 'register') {
      navigate('/nomination-portal');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLogout = async () => {
    try {
      await apiLogoutUser();
    } catch {
      // Proceed with clearing local session even if server is temporarily unreachable
    }
    const freshEntry = createInitialFormData();
    formDataRef.current = freshEntry;
    setFormData(freshEntry);
    setSavedEntries([]);
    setUser(null);
    setSyncError('');
    setMyEntriesOpen(false);
    setCurrentStep(1);
    persistPortalState({
      user: null,
      formData: freshEntry,
      savedEntries: [],
      currentStep: 1,
    });
    navigate('/login');
  };

  const handleSubmitConfirmed = async () => {
    const submittedAtIst = formatSubmittedIst();
    const timeString = formatSavedTime();
    const latestEntry = formDataRef.current;

    try {
      const { nomination } = await apiSubmitNomination({
        draftEntryId: latestEntry.draftEntryId,
        userEmail: user?.acc_email || latestEntry.nominator_email || latestEntry.nominee_email,
        entry_track: latestEntry.entry_track || 'main',
        category: latestEntry.category || '',
        submittedAtIst,
        formData: latestEntry,
      });

      const submittedEntry = mapNominationDoc(nomination);
      formDataRef.current = submittedEntry;
      setFormData(submittedEntry);
      setSavedEntries((prev) => upsertSavedEntry(submittedEntry, prev));
      setLastSavedAt(timeString);
      setSyncError('');
      goToStep(6);
    } catch (err) {
      const msg =
        err?.status === 401
          ? 'Your session has expired. Please log in again and resubmit.'
          : err.message ||
            'Failed to submit nomination to MongoDB. Please try again.';
      setSyncError(msg);
      throw new Error(msg, { cause: err });
    }
  };

  const handleStartAnotherEntry = () => {
    const freshEntry = createInitialFormData();
    formDataRef.current = freshEntry;
    setFormData(freshEntry);
    setMyEntriesOpen(false);
    goToStep(2);
  };

  const handleResumeDraft = (entry) => {
    formDataRef.current = entry;
    setFormData(entry);
    setMyEntriesOpen(false);
    const resumeStep =
      entry.lastEditedStep && entry.lastEditedStep >= 2 && entry.lastEditedStep <= 5
        ? entry.lastEditedStep
        : 2;
    goToStep(resumeStep);
  };

  const handleViewSubmitted = (entry) => {
    formDataRef.current = entry;
    setFormData(entry);
    setMyEntriesOpen(false);
    goToStep(6);
  };

  const isLocked = activeStep === 6 || formData.status === 'Submitted';

  const pageTitle =
    authMode === 'register'
      ? 'Register | BGM National Cattle and Dairy Awards 2027'
      : authMode === 'login'
        ? 'Log in | BGM National Cattle and Dairy Awards 2027'
        : 'Nomination portal | BGM National Cattle and Dairy Awards 2027';

  return (
    <Layout title={pageTitle}>
      <div className="portal-shell">
        {!isAuthOnlyView && (
          <>
            <PortalTopBanner
              currentStep={activeStep}
              user={user}
              lastSavedTime={lastSavedAt}
              onOpenMyEntries={() => setMyEntriesOpen(true)}
              onLogout={handleLogout}
            />

            <WizardStepper
              currentStep={activeStep}
              isLocked={isLocked}
              onStepSelect={(stepNum) => goToStep(stepNum)}
            />
          </>
        )}

        {syncError && (
          <div className="wrap portal-no-print" style={{ marginTop: '14px' }}>
            <div
              role="alert"
              className="cap"
              style={{
                padding: '10px 14px',
                background: '#fff3cd',
                borderLeft: '4px solid #b45309',
                color: '#1c2a20',
              }}
            >
              {syncError}
            </div>
          </div>
        )}

        {activeStep === 1 && (
          <Step1Register
            key={authMode}
            authMode={authMode}
            onRegisterVerified={handleRegisterVerified}
            onLoginSuccess={handleLoginSuccess}
            initialLoggedInUser={user}
            onContinueAsCurrentUser={() => {
              setCurrentStep(2);
              navigate('/nomination-portal');
            }}
          />
        )}

        {activeStep === 2 && (
          <Step2Category
            formData={formData}
            onChangeField={handleChangeField}
            onBack={() => goToStep(1)}
            onSaveDraft={() => handleSaveDraft(2)}
            onContinue={() => {
              handleSaveDraft(3);
              goToStep(3);
            }}
          />
        )}

        {activeStep === 3 && (
          <Step3YourEntry
            formData={formData}
            savedEntries={savedEntries}
            onChangeField={handleChangeField}
            onSaveDraft={() => handleSaveDraft(3)}
            onBack={() => goToStep(2)}
            onContinue={() => goToStep(4)}
          />
        )}

        {activeStep === 4 && (
          <Step4Documents
            formData={formData}
            onChangeField={handleChangeField}
            onSaveDraft={() => handleSaveDraft(4)}
            onBack={() => goToStep(3)}
            onContinue={() => goToStep(5)}
          />
        )}

        {activeStep === 5 && (
          <Step5Review
            formData={formData}
            savedEntries={savedEntries}
            onChangeField={handleChangeField}
            onJumpToStep={(targetStep) => goToStep(targetStep)}
            onSaveDraft={() => handleSaveDraft(5)}
            onBack={() => goToStep(4)}
            onSubmitConfirmed={handleSubmitConfirmed}
          />
        )}

        {activeStep === 6 && (
          <Step6Confirmation
            user={user}
            formData={formData}
            savedEntries={savedEntries}
            onStartAnotherEntry={handleStartAnotherEntry}
            onResumeDraft={handleResumeDraft}
            onViewSubmitted={handleViewSubmitted}
          />
        )}
      </div>

      {/* My Entries Modal */}
      {myEntriesOpen && (
        <div
          className="portal-modal-backdrop portal-no-print"
          role="dialog"
          aria-modal="true"
          aria-labelledby="my-entries-modal-title"
        >
          <div className="portal-modal-panel" style={{ maxWidth: '680px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '14px',
              }}
            >
              <div>
                <div className="eb" style={{ color: '#007a00', fontSize: '13px' }}>
                  Nomination portal
                </div>
                <h3 id="my-entries-modal-title" className="h3" style={{ fontSize: '26px' }}>
                  MY ENTRIES
                </h3>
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
                onClick={() => setMyEntriesOpen(false)}
              >
                CLOSE
              </button>
            </div>

            {savedEntries.length === 0 ? (
              <p className="cap" style={{ color: '#4f5557' }}>
                You haven&apos;t saved or submitted any entries yet.
              </p>
            ) : (
              <div
                style={{
                  maxHeight: '360px',
                  overflowY: 'auto',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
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
                        padding: '12px 0',
                        borderBottom: '1px solid #d9d6ca',
                      }}
                    >
                      <div>
                        <div className="eb" style={{ fontSize: '13px', color: '#4f5557' }}>
                          {displayId}
                        </div>
                        <div style={{ fontWeight: 600, color: '#1c2a20' }}>
                          {entry.work_title || entry.nominee_name || cat.title}
                        </div>
                        <div className="cap" style={{ color: '#4f5557', fontSize: '14px' }}>
                          {cat.title}
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span
                          className="eb"
                          style={{
                            fontSize: '12px',
                            padding: '4px 10px',
                            background: isSubmitted ? '#007a00' : '#f6f2dc',
                            color: isSubmitted ? '#ffffff' : '#0c4a21',
                          }}
                        >
                          {entry.status}
                        </span>
                        {isSubmitted ? (
                          <button
                            type="button"
                            className="btn bl"
                            style={{
                              minHeight: '36px',
                              padding: '0 12px',
                              fontSize: '13px',
                              background: '#ffffff',
                              cursor: 'pointer',
                            }}
                            onClick={() => handleViewSubmitted(entry)}
                          >
                            VIEW
                          </button>
                        ) : (
                          <button
                            type="button"
                            className="btn bp"
                            style={{
                              minHeight: '36px',
                              padding: '0 12px',
                              fontSize: '13px',
                              border: 0,
                              cursor: 'pointer',
                            }}
                            onClick={() => handleResumeDraft(entry)}
                          >
                            CONTINUE
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div style={{ marginTop: '18px', display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="btn bp"
                style={{ border: 0, cursor: 'pointer' }}
                onClick={handleStartAnotherEntry}
              >
                START ANOTHER ENTRY
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
