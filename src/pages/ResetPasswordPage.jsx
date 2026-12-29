import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import '../styles/portal.css';
import {
  apiResetPassword,
  apiValidateResetToken,
} from '../utils/portalApi';
import { isValidPasswordStrength } from '../utils/portalAuthStorage';

export function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = searchParams.get('token') || '';
  const email = searchParams.get('email') || '';

  const [tokenCheck, setTokenCheck] = useState({
    loading: true,
    valid: false,
    reason: 'invalid',
    account: null,
  });
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    apiValidateResetToken({ email, token })
      .then((res) => {
        if (!active) return;
        setTokenCheck({
          loading: false,
          valid: Boolean(res.valid),
          reason: res.reason || 'invalid',
          account: res.account || null,
        });
      })
      .catch(() => {
        if (!active) return;
        setTokenCheck({
          loading: false,
          valid: false,
          reason: 'invalid',
          account: null,
        });
      });
    return () => {
      active = false;
    };
  }, [email, token]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError('');

    const nextErrors = {};
    if (!isValidPasswordStrength(newPassword)) {
      nextErrors.newPassword =
        'Password must be at least 8 characters and include at least one letter and one number.';
    }
    if (confirmPassword !== newPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      await apiResetPassword({ email, token, newPassword });
      navigate('/login', {
        replace: true,
        state: {
          prefillEmail: tokenCheck.account?.acc_email || email,
          registeredMessage:
            'Password updated successfully! Please log in with your new password.',
        },
      });
    } catch (err) {
      setSubmitError(
        err.message ||
          'This password reset link is invalid, expired, or has already been used.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout title="Reset password | BGM National Cattle and Dairy Awards 2027">
      <div className="portal-shell">
        <div className="wrap portal-main-section">
          <div style={{ maxWidth: '540px', margin: '0 auto' }}>
            {tokenCheck.loading ? (
              <div className="portal-card portal-card-gold-top">
                <p className="cap" style={{ margin: 0, color: '#4f5557' }}>
                  Verifying your password reset link...
                </p>
              </div>
            ) : !tokenCheck.valid ? (
              <div
                className="portal-card portal-card-gold-top"
                style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
              >
                <div>
                  <div
                    className="eb"
                    style={{ color: '#b45309', fontSize: '13px' }}
                  >
                    Password reset
                  </div>
                  <h3 className="h3" style={{ fontSize: '26px', marginTop: '4px' }}>
                    {tokenCheck.reason === 'expired'
                      ? 'RESET LINK EXPIRED'
                      : 'INVALID RESET LINK'}
                  </h3>
                </div>
                <p className="cap" style={{ margin: 0, color: '#4f5557' }}>
                  {tokenCheck.reason === 'expired'
                    ? 'This password reset link was valid for 1 hour and has now expired. Please request a fresh reset link from the login page.'
                    : 'This password reset link is invalid, has already been used, or belongs to another browser session.'}
                </p>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '12px',
                    marginTop: '4px',
                  }}
                >
                  <Link to="/login" className="btn bp">
                    GO TO LOG IN
                  </Link>
                  <Link to="/register" className="btn bl">
                    REGISTER NOW
                  </Link>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Create new password"
                className="portal-card portal-card-gold-top"
                style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}
              >
                <div>
                  <div
                    className="eb"
                    style={{ color: '#007a00', fontSize: '13px' }}
                  >
                    Password reset
                  </div>
                  <h3 className="h3" style={{ fontSize: '26px', marginTop: '4px' }}>
                    CREATE NEW PASSWORD
                  </h3>
                  <p
                    className="cap"
                    style={{ margin: '8px 0 0', color: '#4f5557' }}
                  >
                    Updating password for{' '}
                    <strong>{tokenCheck.account.acc_email}</strong>
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                  }}
                >
                  <div
                    className={`fl ${errors.newPassword ? 'has-error' : ''}`}
                  >
                    <label htmlFor="reset_new_password">NEW PASSWORD *</label>
                    <input
                      id="reset_new_password"
                      type="password"
                      value={newPassword}
                      onChange={(e) => {
                        setNewPassword(e.target.value);
                        if (errors.newPassword) {
                          setErrors((prev) => ({ ...prev, newPassword: '' }));
                        }
                      }}
                    />
                    <span className="portal-helper">
                      At least 8 characters, including at least one letter and one
                      number.
                    </span>
                    {errors.newPassword && (
                      <span className="portal-error">{errors.newPassword}</span>
                    )}
                  </div>

                  <div
                    className={`fl ${
                      errors.confirmPassword ? 'has-error' : ''
                    }`}
                  >
                    <label htmlFor="reset_confirm_password">
                      CONFIRM NEW PASSWORD *
                    </label>
                    <input
                      id="reset_confirm_password"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        if (errors.confirmPassword) {
                          setErrors((prev) => ({
                            ...prev,
                            confirmPassword: '',
                          }));
                        }
                      }}
                    />
                    {errors.confirmPassword && (
                      <span className="portal-error">
                        {errors.confirmPassword}
                      </span>
                    )}
                  </div>
                </div>

                {submitError && (
                  <p
                    role="alert"
                    className="cap"
                    style={{
                      margin: 0,
                      padding: '10px 12px',
                      background: '#fff7e6',
                      borderLeft: '4px solid #e9a800',
                      color: '#1c2a20',
                    }}
                  >
                    {submitError}
                  </p>
                )}

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12px',
                  }}
                >
                  <button
                    type="submit"
                    className="btn bp"
                    disabled={isSubmitting}
                    style={{
                      border: 0,
                      cursor: isSubmitting ? 'wait' : 'pointer',
                    }}
                  >
                    {isSubmitting ? 'UPDATING...' : 'UPDATE PASSWORD'}
                  </button>
                  <Link to="/login" className="cap" style={{ fontWeight: 600 }}>
                    Back to log in
                  </Link>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
