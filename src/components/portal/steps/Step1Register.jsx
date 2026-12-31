import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  isValidEmail,
  isValidMobile,
} from '../../../data/nominationWizardData';
import {
  generateOtpCode,
  generateResetToken,
  sendOtpEmail,
  sendPasswordResetEmail,
} from '../../../utils/emailOtp';
import {
  isValidPasswordStrength,
} from '../../../utils/portalAuthStorage';
import {
  apiCheckEmailExists,
  apiCreateResetToken,
  apiLoginUser,
  apiRegisterUser,
} from '../../../utils/portalApi';
import { BASE_PATH } from '../../../utils/appPaths';
import { NeedHelpSidebar } from '../NeedHelpSidebar';

const INITIAL_REG_FORM = {
  acc_full_name: '',
  acc_email: '',
  acc_mobile: '',
  acc_organisation: '',
  acc_password: '',
  acc_password_confirm: '',
  acc_accept_terms: false,
};

export function Step1Register({
  authMode = 'both',
  onRegisterVerified,
  onLoginSuccess,
  initialLoggedInUser,
  onContinueAsCurrentUser,
}) {
  const location = useLocation();
  const routeNotice = location.state?.registeredMessage || '';
  const prefillEmail = location.state?.prefillEmail || '';

  const [regForm, setRegForm] = useState(INITIAL_REG_FORM);
  const [regErrors, setRegErrors] = useState({});
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [otpVisible, setOtpVisible] = useState(false);
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  const [resendSeconds, setResendSeconds] = useState(0);
  const [otpBanner, setOtpBanner] = useState('');
  const otpRefs = useRef([]);

  const [loginEmail, setLoginEmail] = useState(prefillEmail);
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetStatus, setResetStatus] = useState(null);
  const [isSendingResetLink, setIsSendingResetLink] = useState(false);
  const [resetDemoLink, setResetDemoLink] = useState('');

  useEffect(() => {
    if (resendSeconds <= 0) return undefined;
    const timer = window.setInterval(() => {
      setResendSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [resendSeconds]);

  const handleRegChange = (field) => (event) => {
    const value =
      field === 'acc_accept_terms' ? event.target.checked : event.target.value;
    setRegForm((prev) => ({ ...prev, [field]: value }));
    if (regErrors[field]) {
      setRegErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validateRegisterFields = () => {
    const errors = {};
    if (!regForm.acc_full_name.trim()) {
      errors.acc_full_name = 'Please enter your full name.';
    }
    if (!isValidEmail(regForm.acc_email)) {
      errors.acc_email = 'Please enter a valid email address.';
    }
    if (!isValidMobile(regForm.acc_mobile)) {
      errors.acc_mobile =
        'Please enter a valid 10-digit mobile number (include country code for numbers outside India).';
    }
    if (!isValidPasswordStrength(regForm.acc_password)) {
      errors.acc_password =
        'Password must be at least 8 characters and include at least one letter and one number.';
    }
    if (regForm.acc_password_confirm !== regForm.acc_password) {
      errors.acc_password_confirm = 'Passwords do not match.';
    }
    if (!regForm.acc_accept_terms) {
      errors.acc_accept_terms =
        'You must agree to the Terms and Conditions and Privacy Notice.';
    }
    return errors;
  };

  const dispatchOtpToEmail = async (code) => {
    const targetEmail = regForm.acc_email.trim();
    const targetName = regForm.acc_full_name.trim();
    try {
      const result = await sendOtpEmail({
        toEmail: targetEmail,
        toName: targetName,
        otpCode: code,
      });
      if (result.sentViaEmail) {
        setOtpBanner(
          `A 6-digit verification code has been emailed to ${targetEmail} (valid for 10 minutes).`
        );
      } else if (import.meta.env.DEV) {
        setOtpBanner(
          `A 6-digit verification code has been sent to ${targetEmail} (valid for 10 minutes). Demo code: ${code}`
        );
      } else {
        setOtpBanner(
          'Email verification service is temporarily unavailable. Please try again in a moment.'
        );
        return false;
      }
      return true;
    } catch {
      if (import.meta.env.DEV) {
        setOtpBanner(
          `Email service could not be reached. Use verification code ${code} for ${targetEmail} (demo fallback).`
        );
        return true;
      }
      setOtpBanner(
        'Could not send the verification email right now. Please check your email address or try again in a moment.'
      );
      return false;
    }
  };

  const handleRegisterAndVerify = async (event) => {
    event.preventDefault();
    const errors = validateRegisterFields();
    setRegErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    setIsSendingOtp(true);
    try {
      const check = await apiCheckEmailExists(regForm.acc_email.trim());
      if (check.exists) {
        setRegErrors((prev) => ({
          ...prev,
          acc_email: 'This email is already registered. Log in instead.',
        }));
        setIsSendingOtp(false);
        return;
      }
    } catch (err) {
      setRegErrors((prev) => ({
        ...prev,
        acc_email: err.message || 'Unable to verify email right now.',
      }));
      setIsSendingOtp(false);
      return;
    }

    const code = generateOtpCode();
    setGeneratedOtp(code);
    setOtpDigits(['', '', '', '', '', '']);
    setOtpError('');
    await dispatchOtpToEmail(code);
    setIsSendingOtp(false);
    setOtpVisible(true);
    setResendSeconds(60);

    window.setTimeout(() => {
      if (otpRefs.current[0]) {
        otpRefs.current[0].focus();
      }
    }, 50);
  };

  const handleResendCode = async () => {
    if (resendSeconds > 0 || isSendingOtp) return;
    const code = generateOtpCode();
    setIsSendingOtp(true);
    setGeneratedOtp(code);
    setOtpDigits(['', '', '', '', '', '']);
    setOtpError('');
    await dispatchOtpToEmail(code);
    setIsSendingOtp(false);
    setResendSeconds(60);
    if (otpRefs.current[0]) {
      otpRefs.current[0].focus();
    }
  };

  const handleOtpDigitChange = (index) => (event) => {
    const raw = event.target.value.replace(/\D/g, '');
    if (!raw) {
      setOtpDigits((prev) => {
        const next = [...prev];
        next[index] = '';
        return next;
      });
      return;
    }

    if (raw.length > 1) {
      const chars = raw.slice(0, 6).split('');
      setOtpDigits((prev) => {
        const next = [...prev];
        chars.forEach((ch, offset) => {
          if (index + offset < 6) next[index + offset] = ch;
        });
        return next;
      });
      const focusTarget = Math.min(index + chars.length, 5);
      if (otpRefs.current[focusTarget]) {
        otpRefs.current[focusTarget].focus();
      }
      setOtpError('');
      return;
    }

    setOtpDigits((prev) => {
      const next = [...prev];
      next[index] = raw;
      return next;
    });
    setOtpError('');
    if (index < 5 && otpRefs.current[index + 1]) {
      otpRefs.current[index + 1].focus();
    }
  };

  const handleOtpKeyDown = (index) => (event) => {
    if (event.key === 'Backspace' && !otpDigits[index] && index > 0) {
      if (otpRefs.current[index - 1]) {
        otpRefs.current[index - 1].focus();
      }
    }
  };

  const handleVerifyOtp = async () => {
    const entered = otpDigits.join('');
    if (entered.length < 6) {
      setOtpError('Please enter all 6 digits of the verification code.');
      return;
    }
    if (entered !== generatedOtp) {
      setOtpError('Verification code does not match. Please check and try again.');
      return;
    }

    try {
      const { user: savedUser } = await apiRegisterUser({
        acc_full_name: regForm.acc_full_name.trim(),
        acc_email: regForm.acc_email.trim(),
        acc_mobile: regForm.acc_mobile.trim(),
        acc_organisation: regForm.acc_organisation.trim(),
        acc_password: regForm.acc_password,
        verified: true,
      });
      onRegisterVerified(savedUser);
    } catch (err) {
      setOtpError(
        err.message || 'Could not save account to database. Please try again.'
      );
    }
  };

  const handleLoginSubmit = async (event) => {
    event.preventDefault();
    setLoginError('');
    if (!isValidEmail(loginEmail) || !loginPassword) {
      setLoginError('Please enter your registered email address and password.');
      return;
    }

    try {
      const { user: matched } = await apiLoginUser({
        acc_email: loginEmail.trim(),
        acc_password: loginPassword,
      });
      if (!matched?.verified) {
        setLoginError('Your email is not yet verified. Please complete verification.');
        return;
      }
      onLoginSuccess(matched);
    } catch (err) {
      setLoginError(
        err.message || 'Invalid email or password. Please try again.'
      );
    }
  };

  const handleForgotSubmit = async (event) => {
    event.preventDefault();
    setResetDemoLink('');
    if (!isValidEmail(resetEmail)) {
      setResetStatus({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    setIsSendingResetLink(true);
    let matched;
    try {
      const check = await apiCheckEmailExists(resetEmail.trim());
      if (!check.exists || !check.account) {
        setResetStatus({
          type: 'error',
          message:
            'No registered account found for that email address. Please register first.',
        });
        setIsSendingResetLink(false);
        return;
      }
      matched = check.account;
    } catch (err) {
      setResetStatus({
        type: 'error',
        message: err.message || 'Unable to verify account right now.',
      });
      setIsSendingResetLink(false);
      return;
    }

    const token = generateResetToken();
    try {
      await apiCreateResetToken({ email: matched.acc_email, token });
    } catch (err) {
      setResetStatus({
        type: 'error',
        message: err.message || 'Unable to create password reset token.',
      });
      setIsSendingResetLink(false);
      return;
    }

    const resetLink = `${window.location.origin}${BASE_PATH}/reset-password?token=${encodeURIComponent(
      token
    )}&email=${encodeURIComponent(matched.acc_email)}`;

    try {
      const result = await sendPasswordResetEmail({
        toEmail: matched.acc_email,
        toName: matched.acc_full_name,
        resetLink,
      });

      if (result.sentViaEmail) {
        setResetStatus({
          type: 'success',
          message: `Password reset link sent to ${matched.acc_email}. Please check your inbox (valid for 1 hour).`,
        });
      } else if (import.meta.env.DEV) {
        setResetDemoLink(resetLink);
        setResetStatus({
          type: 'success',
          message: `Demo reset link ready for ${matched.acc_email} (valid for 1 hour).`,
        });
      } else {
        setResetStatus({
          type: 'error',
          message:
            'Password reset email service is temporarily unavailable. Please try again shortly.',
        });
      }
    } catch {
      if (import.meta.env.DEV) {
        setResetDemoLink(resetLink);
      }
      setResetStatus({
        type: 'error',
        message: import.meta.env.DEV
          ? 'Email service could not be reached right now. You can use the fallback reset link below (valid for 1 hour).'
          : 'Could not send the password reset email right now. Please try again in a few minutes.',
      });
    } finally {
      setIsSendingResetLink(false);
    }
  };

  const registerCard = (
    <form
      onSubmit={handleRegisterAndVerify}
      noValidate
      aria-label="Create your account"
      className="portal-card portal-card-gold-top"
      style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <div>
          <div className="eb" style={{ color: '#007a00', fontSize: '13px' }}>
            New to the portal?
          </div>
          <h3 className="h3" style={{ fontSize: '26px', marginTop: '4px' }}>
            CREATE YOUR ACCOUNT
          </h3>
        </div>
        {authMode === 'register' && (
          <Link to="/login" className="cap" style={{ fontWeight: 600 }}>
            Already registered? Log in
          </Link>
        )}
      </div>

      <div className="portal-form-grid">
        <div className={`fl ${regErrors.acc_full_name ? 'has-error' : ''}`}>
          <label htmlFor="acc_full_name">FULL NAME *</label>
          <input
            id="acc_full_name"
            type="text"
            value={regForm.acc_full_name}
            onChange={handleRegChange('acc_full_name')}
            disabled={otpVisible || isSendingOtp}
          />
          <span className="portal-helper">
            As it should appear on correspondence.
          </span>
          {regErrors.acc_full_name && (
            <span className="portal-error">{regErrors.acc_full_name}</span>
          )}
        </div>

        <div className={`fl ${regErrors.acc_email ? 'has-error' : ''}`}>
          <label htmlFor="acc_email">EMAIL ADDRESS *</label>
          <input
            id="acc_email"
            type="email"
            placeholder="name@example.org"
            value={regForm.acc_email}
            onChange={handleRegChange('acc_email')}
            disabled={otpVisible || isSendingOtp}
          />
          <span className="portal-helper">
            Used to log in. We send a 6-digit code to verify it.
          </span>
          {regErrors.acc_email && (
            <span className="portal-error">{regErrors.acc_email}</span>
          )}
        </div>

        <div className={`fl ${regErrors.acc_mobile ? 'has-error' : ''}`}>
          <label htmlFor="acc_mobile">MOBILE NUMBER *</label>
          <input
            id="acc_mobile"
            type="tel"
            placeholder="98765 43210"
            value={regForm.acc_mobile}
            onChange={handleRegChange('acc_mobile')}
            disabled={otpVisible || isSendingOtp}
          />
          <span className="portal-helper">
            10-digit number. Add the country code for numbers outside India.
          </span>
          {regErrors.acc_mobile && (
            <span className="portal-error">{regErrors.acc_mobile}</span>
          )}
        </div>

        <div className="fl">
          <label htmlFor="acc_organisation">
            ORGANISATION OR INSTITUTION (optional)
          </label>
          <input
            id="acc_organisation"
            type="text"
            value={regForm.acc_organisation}
            onChange={handleRegChange('acc_organisation')}
            disabled={otpVisible || isSendingOtp}
          />
          <span className="portal-helper">Optional.</span>
        </div>

        <div className={`fl ${regErrors.acc_password ? 'has-error' : ''}`}>
          <label htmlFor="acc_password">PASSWORD *</label>
          <input
            id="acc_password"
            type="password"
            value={regForm.acc_password}
            onChange={handleRegChange('acc_password')}
            disabled={otpVisible || isSendingOtp}
          />
          <span className="portal-helper">
            At least 8 characters, with a letter and a number.
          </span>
          {regErrors.acc_password && (
            <span className="portal-error">{regErrors.acc_password}</span>
          )}
        </div>

        <div
          className={`fl ${regErrors.acc_password_confirm ? 'has-error' : ''}`}
        >
          <label htmlFor="acc_password_confirm">CONFIRM PASSWORD *</label>
          <input
            id="acc_password_confirm"
            type="password"
            value={regForm.acc_password_confirm}
            onChange={handleRegChange('acc_password_confirm')}
            disabled={otpVisible || isSendingOtp}
          />
          {regErrors.acc_password_confirm && (
            <span className="portal-error">
              {regErrors.acc_password_confirm}
            </span>
          )}
        </div>
      </div>

      {/* Terms checkbox */}
      <div>
        <label
          className="cap"
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '10px',
            cursor: otpVisible ? 'default' : 'pointer',
          }}
        >
          <input
            type="checkbox"
            checked={regForm.acc_accept_terms}
            onChange={handleRegChange('acc_accept_terms')}
            disabled={otpVisible || isSendingOtp}
            style={{
              width: '19px',
              height: '19px',
              marginTop: '3px',
              accentColor: '#007a00',
              flexShrink: 0,
            }}
          />
          <span>
            I agree to the{' '}
            <Link to="/faqs-and-terms" target="_blank" rel="noreferrer">
              Terms and Conditions
            </Link>{' '}
            and the{' '}
            <Link to="/faqs-and-terms" target="_blank" rel="noreferrer">
              Privacy Notice
            </Link>{' '}
            of the BGM Awards 2027. <span style={{ color: '#a61b1b' }}>*</span>
          </span>
        </label>
        {regErrors.acc_accept_terms && (
          <div className="portal-error" style={{ marginTop: '6px' }}>
            {regErrors.acc_accept_terms}
          </div>
        )}
      </div>

      {!otpVisible ? (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button
            type="submit"
            disabled={isSendingOtp}
            className="btn bp"
            style={{
              border: 0,
              cursor: isSendingOtp ? 'wait' : 'pointer',
            }}
          >
            {isSendingOtp ? 'SENDING OTP...' : 'REGISTER AND VERIFY'}
          </button>
        </div>
      ) : (
        <div
          style={{
            background: '#f6f2dc',
            border: '1px solid #d9d6ca',
            borderLeft: '5px solid #007a00',
            padding: '18px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <div className="fl">
            <label htmlFor="acc_email_otp_0">EMAIL VERIFICATION CODE *</label>
            {otpBanner && (
              <p
                className="cap"
                role="status"
                style={{
                  margin: '0 0 6px 0',
                  color: '#0c4a21',
                  fontWeight: 500,
                }}
              >
                {otpBanner}
              </p>
            )}
            <div className="portal-otp-row">
              {otpDigits.map((digit, index) => (
                <input
                  key={index}
                  id={`acc_email_otp_${index}`}
                  ref={(el) => {
                    otpRefs.current[index] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  aria-label={`Verification digit ${index + 1}`}
                  className="portal-otp-box"
                  value={digit}
                  onChange={handleOtpDigitChange(index)}
                  onKeyDown={handleOtpKeyDown(index)}
                />
              ))}
              <button
                type="button"
                className="btn bl"
                disabled={resendSeconds > 0 || isSendingOtp}
                onClick={handleResendCode}
                style={{
                  background: '#ffffff',
                  minHeight: '44px',
                  padding: '0 16px',
                  cursor:
                    resendSeconds > 0 || isSendingOtp
                      ? 'not-allowed'
                      : 'pointer',
                }}
              >
                {resendSeconds > 0
                  ? `RESEND CODE (${resendSeconds}s)`
                  : 'RESEND CODE'}
              </button>
            </div>
            <span className="portal-helper">
              6 digits, valid for 10 minutes. Resend after 60 seconds.
            </span>
            {otpError && <span className="portal-error">{otpError}</span>}
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '10px',
              alignItems: 'center',
            }}
          >
            <button
              type="button"
              onClick={() => {
                setOtpVisible(false);
                setOtpError('');
              }}
              style={{
                background: 'transparent',
                border: 0,
                color: '#0c4a21',
                textDecoration: 'underline',
                cursor: 'pointer',
                fontSize: '15px',
                padding: 0,
              }}
            >
              Edit registration details
            </button>
            <button
              type="button"
              className="btn bp"
              style={{ border: 0, cursor: 'pointer' }}
              onClick={handleVerifyOtp}
            >
              VERIFY &amp; COMPLETE REGISTRATION
            </button>
          </div>
        </div>
      )}
    </form>
  );

  const loginCard = (
    <div
      className="chamfer-lg"
      style={{
        background: '#0c4a21',
        color: '#ffffff',
        padding: authMode === 'login' ? '32px' : '26px 26px 28px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
      }}
    >
      <div className="eb" style={{ color: '#e9a800', fontSize: '13px' }}>
        {authMode === 'login' ? 'Nomination portal sign in' : 'Registered users'}
      </div>
      <h3 className="h3" style={{ color: '#ffffff', fontSize: '26px' }}>
        {authMode === 'login' ? 'LOG IN TO YOUR ACCOUNT' : 'ALREADY REGISTERED?'}
      </h3>

      {routeNotice && (
        <p
          role="status"
          className="cap"
          style={{
            margin: 0,
            padding: '12px 14px',
            background: '#1c2a20',
            borderLeft: '4px solid #e9a800',
            color: '#ffffff',
          }}
        >
          {routeNotice}
        </p>
      )}

      {!showForgotPassword ? (
        <form
          onSubmit={handleLoginSubmit}
          noValidate
          aria-label="Log in"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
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
              <label htmlFor="login_email">EMAIL</label>
              <input
                id="login_email"
                type="email"
                placeholder="name@example.org"
                value={loginEmail}
                onChange={(e) => {
                  setLoginEmail(e.target.value);
                  if (loginError) setLoginError('');
                }}
              />
            </div>
            <div className="fl">
              <label htmlFor="login_password">PASSWORD</label>
              <input
                id="login_password"
                type="password"
                value={loginPassword}
                onChange={(e) => {
                  setLoginPassword(e.target.value);
                  if (loginError) setLoginError('');
                }}
              />
            </div>
          </div>

          {loginError && (
            <p
              role="alert"
              className="cap"
              style={{
                margin: 0,
                padding: '10px 12px',
                background: '#1c2a20',
                borderLeft: '4px solid #e9a800',
                color: '#ffffff',
              }}
            >
              {loginError}
            </p>
          )}

          <button
            type="submit"
            className="btn bp"
            style={{ border: 0, cursor: 'pointer', width: '100%' }}
          >
            LOG IN
          </button>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '10px',
              alignItems: 'center',
            }}
          >
            <button
              type="button"
              onClick={() => {
                setShowForgotPassword(true);
                setResetEmail(loginEmail);
                setResetStatus(null);
                setResetDemoLink('');
              }}
              className="cap"
              style={{
                background: 'transparent',
                border: 0,
                color: '#c9d48c',
                textDecoration: 'underline',
                cursor: 'pointer',
                padding: 0,
              }}
            >
              Forgot password?
            </button>

            {authMode === 'login' && (
              <Link to="/register" className="cap" style={{ color: '#e9a800' }}>
                New user? Register now
              </Link>
            )}
          </div>
        </form>
      ) : (
        <form
          onSubmit={handleForgotSubmit}
          noValidate
          aria-label="Reset password"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <p className="cap" style={{ margin: 0, color: '#c9d48c' }}>
            Enter your registered email address. We will send a reset link valid
            for 1 hour.
          </p>
          <div style={{ background: '#ffffff', padding: '14px' }}>
            <div className="fl">
              <label htmlFor="reset_email">REGISTERED EMAIL</label>
              <input
                id="reset_email"
                type="email"
                placeholder="name@example.org"
                value={resetEmail}
                onChange={(e) => {
                  setResetEmail(e.target.value);
                  if (resetStatus) setResetStatus(null);
                  if (resetDemoLink) setResetDemoLink('');
                }}
              />
            </div>
          </div>

          {resetStatus && (
            <div
              role="status"
              className="cap"
              style={{
                margin: 0,
                padding: '10px 12px',
                background: '#1c2a20',
                borderLeft: `4px solid ${
                  resetStatus.type === 'success' ? '#007a00' : '#e9a800'
                }`,
                color: '#ffffff',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <span>{resetStatus.message}</span>
              {resetDemoLink && (
                <a
                  href={resetDemoLink}
                  style={{ color: '#e9a800', wordBreak: 'break-all' }}
                >
                  Open password reset page
                </a>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={isSendingResetLink}
            className="btn bp"
            style={{
              border: 0,
              cursor: isSendingResetLink ? 'wait' : 'pointer',
              opacity: isSendingResetLink ? 0.7 : 1,
              width: '100%',
            }}
          >
            {isSendingResetLink ? 'SENDING RESET LINK...' : 'SEND RESET LINK'}
          </button>
          <div>
            <button
              type="button"
              onClick={() => setShowForgotPassword(false)}
              className="cap"
              style={{
                background: 'transparent',
                border: 0,
                color: '#c9d48c',
                textDecoration: 'underline',
                cursor: 'pointer',
                padding: 0,
              }}
            >
              Back to log in
            </button>
          </div>
        </form>
      )}
    </div>
  );

  return (
    <div className="wrap portal-main-section">
      {initialLoggedInUser && initialLoggedInUser.verified && (
        <div
          className="portal-card"
          style={{
            marginBottom: '24px',
            background: '#f6f2dc',
            borderLeft: '6px solid #007a00',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <div>
            <div className="eb" style={{ color: '#007a00', fontSize: '13px' }}>
              Signed in
            </div>
            <div className="cap" style={{ color: '#1c2a20' }}>
              You are currently signed in as{' '}
              <strong>{initialLoggedInUser.acc_full_name}</strong> (
              {initialLoggedInUser.acc_email}).
            </div>
          </div>
          <button
            type="button"
            className="btn bp"
            style={{ border: 0, cursor: 'pointer' }}
            onClick={onContinueAsCurrentUser}
          >
            Continue to Step 2
          </button>
        </div>
      )}

      {authMode === 'register' && (
        <div style={{ maxWidth: '760px', margin: '0 auto' }}>{registerCard}</div>
      )}

      {authMode === 'login' && (
        <div style={{ maxWidth: '540px', margin: '0 auto' }}>{loginCard}</div>
      )}

      {authMode === 'both' && (
        <div className="portal-two-col-step1">
          {registerCard}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
            {loginCard}
            <NeedHelpSidebar />
          </div>
        </div>
      )}
    </div>
  );
}
