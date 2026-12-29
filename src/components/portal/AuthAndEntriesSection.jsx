import { useState } from 'react';
import { MY_ENTRIES_DATA } from '../../data/portalData';

const INITIAL_REGISTER = {
  fullName: '',
  email: '',
  mobile: '',
  organisation: '',
  password: '',
  consent: false,
};

const INITIAL_LOGIN = {
  email: '',
  password: '',
};

export function AuthAndEntriesSection() {
  const [registerForm, setRegisterForm] = useState(INITIAL_REGISTER);
  const [registerStatus, setRegisterStatus] = useState(null);

  const [loginForm, setLoginForm] = useState(INITIAL_LOGIN);
  const [loginStatus, setLoginStatus] = useState(null);
  const [activeUserName, setActiveUserName] = useState('');

  const handleRegisterChange = (field) => (event) => {
    const value =
      field === 'consent' ? event.target.checked : event.target.value;
    setRegisterForm((prev) => ({ ...prev, [field]: value }));
    if (registerStatus) setRegisterStatus(null);
  };

  const handleLoginChange = (field) => (event) => {
    setLoginForm((prev) => ({ ...prev, [field]: event.target.value }));
    if (loginStatus) setLoginStatus(null);
  };

  const handleRegisterSubmit = (event) => {
    event.preventDefault();
    if (
      !registerForm.fullName.trim() ||
      !registerForm.email.trim() ||
      !registerForm.password.trim()
    ) {
      setRegisterStatus({
        type: 'error',
        message: 'Please enter your full name, email address, and a password.',
      });
      return;
    }
    if (!registerForm.consent) {
      setRegisterStatus({
        type: 'error',
        message: 'Please agree to the terms before registering.',
      });
      return;
    }
    setActiveUserName(registerForm.fullName.trim());
    setRegisterStatus({
      type: 'success',
      message: `Account created for ${registerForm.fullName.trim()}. A verification code has been queued for ${registerForm.email.trim()}.`,
    });
  };

  const handleLoginSubmit = (event) => {
    event.preventDefault();
    if (!loginForm.email.trim() || !loginForm.password.trim()) {
      setLoginStatus({
        type: 'error',
        message: 'Please enter both your email address and password.',
      });
      return;
    }
    const displayName = loginForm.email.trim().split('@')[0];
    setActiveUserName(displayName);
    setLoginStatus({
      type: 'success',
      message: `Signed in as ${loginForm.email.trim()}. Your saved entries are below.`,
    });
  };

  const handleScrollToEntry = (event) => {
    event.preventDefault();
    const entryEl = document.getElementById('entry');
    if (entryEl) {
      entryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="sec">
      <div
        className="wrap"
        style={{
          display: 'grid',
          gridTemplateColumns:
            'repeat(auto-fit, minmax(min(360px, 100%), 1fr))',
          gap: '24px',
        }}
      >
        <form
          aria-label="Register"
          onSubmit={handleRegisterSubmit}
          noValidate
          className="card-pad-form"
          style={{
            background: '#ffffff',
            border: '1px solid #d9d6ca',
            borderTop: '6px solid #e9a800',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          <div className="eb" style={{ color: '#007a00' }}>
            New here?
          </div>
          <h2 className="h2" style={{ fontSize: '30px' }}>
            Create your free account
          </h2>

          <div className="fl">
            <label htmlFor="r1">Full name</label>
            <input
              id="r1"
              type="text"
              value={registerForm.fullName}
              onChange={handleRegisterChange('fullName')}
            />
          </div>

          <div className="fl">
            <label htmlFor="r2">Email address</label>
            <input
              id="r2"
              type="email"
              value={registerForm.email}
              onChange={handleRegisterChange('email')}
            />
          </div>

          <div className="fl">
            <label htmlFor="r3">Mobile number</label>
            <input
              id="r3"
              type="tel"
              value={registerForm.mobile}
              onChange={handleRegisterChange('mobile')}
            />
          </div>

          <div className="fl">
            <label htmlFor="r4">Organisation (optional)</label>
            <input
              id="r4"
              type="text"
              value={registerForm.organisation}
              onChange={handleRegisterChange('organisation')}
            />
          </div>

          <div className="fl">
            <label htmlFor="r5">Create a password</label>
            <input
              id="r5"
              type="password"
              value={registerForm.password}
              onChange={handleRegisterChange('password')}
            />
          </div>

          <label
            className="cap"
            style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}
          >
            <input
              type="checkbox"
              checked={registerForm.consent}
              onChange={handleRegisterChange('consent')}
              style={{ width: '20px', height: '20px', marginTop: '3px' }}
            />
            I agree to the terms and to receive updates about the awards by
            email and WhatsApp.
          </label>

          <button
            type="submit"
            className="btn bp"
            style={{ border: 0, cursor: 'pointer', alignSelf: 'flex-start' }}
          >
            Register
          </button>

          {registerStatus && (
            <p
              className="cap"
              role="status"
              style={{
                margin: 0,
                padding: '10px 14px',
                background:
                  registerStatus.type === 'success' ? '#f6f2dc' : '#fff3cd',
                borderLeft: `4px solid ${
                  registerStatus.type === 'success' ? '#007a00' : '#e9a800'
                }`,
                color: '#1c2a20',
              }}
            >
              {registerStatus.message}
            </p>
          )}

          <p className="cap" style={{ margin: 0, color: '#4f5557' }}>
            We&apos;ll send a one-time code to your email to confirm your
            account.
          </p>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <form
            aria-label="Log in"
            onSubmit={handleLoginSubmit}
            noValidate
            className="chamfer-lg card-pad-form"
            style={{
              background: '#0c4a21',
              color: '#ffffff',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <div className="eb" style={{ color: '#e9a800' }}>
              Already registered?
            </div>
            <h2 className="h2" style={{ fontSize: '30px', color: '#ffffff' }}>
              Log in
            </h2>

            <div
              style={{
                background: '#ffffff',
                padding: '18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              <div className="fl">
                <label htmlFor="l1">Email address</label>
                <input
                  id="l1"
                  type="email"
                  value={loginForm.email}
                  onChange={handleLoginChange('email')}
                />
              </div>

              <div className="fl">
                <label htmlFor="l2">Password</label>
                <input
                  id="l2"
                  type="password"
                  value={loginForm.password}
                  onChange={handleLoginChange('password')}
                />
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                gap: '16px',
                alignItems: 'center',
                flexWrap: 'wrap',
              }}
            >
              <button
                type="submit"
                className="btn bp"
                style={{ border: 0, cursor: 'pointer' }}
              >
                Log in
              </button>
              <a
                href="#reset-password"
                className="cap"
                style={{ color: '#c9d48c' }}
                onClick={(event) => {
                  event.preventDefault();
                  setLoginStatus({
                    type: 'success',
                    message:
                      'Password reset instructions can be requested via info@bgmfoundation.org.',
                  });
                }}
              >
                Forgot your password?
              </a>
            </div>

            {loginStatus && (
              <p
                className="cap"
                role="status"
                style={{
                  margin: 0,
                  padding: '10px 14px',
                  background: '#1c2a20',
                  borderLeft: `4px solid ${
                    loginStatus.type === 'success' ? '#e9a800' : '#f5bb1c'
                  }`,
                  color: '#ffffff',
                }}
              >
                {loginStatus.message}
              </p>
            )}
          </form>

          <div
            style={{
              background: '#ffffff',
              border: '1px solid #d9d6ca',
              padding: '28px',
            }}
          >
            <div className="eb" style={{ color: '#007a00' }}>
              My entries
            </div>
            <h2
              className="h2"
              style={{ fontSize: '26px', marginBottom: '6px' }}
            >
              Welcome back,{' '}
              <span className={activeUserName ? undefined : 'pend'}>
                {activeUserName || '[Name]'}
              </span>
            </h2>

            {MY_ENTRIES_DATA.map((entry) => (
              <div
                key={entry.id}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '12px',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '14px 0',
                  borderBottom: '1px solid #d9d6ca',
                }}
              >
                <div>
                  <div
                    className="eb"
                    style={{ fontSize: '13px', color: '#4f5557' }}
                  >
                    {entry.id}
                  </div>
                  <div style={{ fontWeight: 600 }}>{entry.category}</div>
                </div>
                <span
                  className="eb"
                  style={{
                    fontSize: '12px',
                    background: entry.badgeBg,
                    color: entry.badgeColor,
                    padding: '4px 10px',
                  }}
                >
                  {entry.status}
                </span>
                <a
                  className="btn bl"
                  href="#entry"
                  onClick={handleScrollToEntry}
                  style={{ minHeight: '44px' }}
                >
                  {entry.actionLabel}
                </a>
              </div>
            ))}

            <div
              style={{
                marginTop: '16px',
                display: 'flex',
                gap: '12px',
                flexWrap: 'wrap',
              }}
            >
              <a
                className="btn bp"
                href="#entry"
                onClick={handleScrollToEntry}
              >
                Start a new entry
              </a>
              <a
                className="btn bl"
                href="#entry"
                onClick={handleScrollToEntry}
              >
                Start a short entry
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
