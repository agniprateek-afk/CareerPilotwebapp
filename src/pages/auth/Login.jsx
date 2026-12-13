import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import AuthShell from '../../components/auth/AuthShell';
import PasswordInput from '../../components/auth/PasswordInput';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const REMEMBERED_EMAIL_KEY = 'careerpilot_remembered_email';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const redirectTimerRef = useRef(null);

  const [email, setEmail] = useState(() => localStorage.getItem(REMEMBERED_EMAIL_KEY) || '');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(() => Boolean(localStorage.getItem(REMEMBERED_EMAIL_KEY)));
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [showForgotPanel, setShowForgotPanel] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const validateField = (field, value) => {
    if (field === 'email') {
      const trimmed = value.trim();
      if (!trimmed) return 'Email address is required.';
      if (!EMAIL_REGEX.test(trimmed)) return 'Enter a valid email address (e.g. you@university.edu).';
      return '';
    }
    if (field === 'password') {
      if (!value) return 'Password is required.';
      if (value.length < 8) return 'Password must be at least 8 characters.';
      return '';
    }
    return '';
  };

  const validateAll = () => {
    const nextErrors = {};
    const emailError = validateField('email', email);
    const passwordError = validateField('password', password);
    if (emailError) nextErrors.email = emailError;
    if (passwordError) nextErrors.password = passwordError;
    setErrors(nextErrors);
    setTouched({ email: true, password: true });
    return Object.keys(nextErrors).length === 0;
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    if (statusMessage?.type === 'error') setStatusMessage(null);
    if (touched.email) {
      setErrors((prev) => ({ ...prev, email: validateField('email', value) }));
    }
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    if (statusMessage?.type === 'error') setStatusMessage(null);
    if (touched.password) {
      setErrors((prev) => ({ ...prev, password: validateField('password', value) }));
    }
  };

  const handleBlur = (field, value) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateAll()) {
      setStatusMessage({
        type: 'error',
        text: 'Please fix the highlighted fields before signing in.',
      });
      return;
    }

    setLoading(true);
    setStatusMessage(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 550));

      const cleanEmail = email.trim();
      if (rememberMe) {
        localStorage.setItem(REMEMBERED_EMAIL_KEY, cleanEmail);
      } else {
        localStorage.removeItem(REMEMBERED_EMAIL_KEY);
      }

      const derivedName = cleanEmail
        .split('@')[0]
        .replace(/[._-]+/g, ' ')
        .replace(/\b\w/g, (char) => char.toUpperCase());

      await login({ email: cleanEmail, name: derivedName || 'Student' });
      setStatusMessage({
        type: 'success',
        text: 'Signed in (mock preview). Redirecting to your dashboard...',
      });

      redirectTimerRef.current = setTimeout(() => {
        navigate('/dashboard');
      }, 450);
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'Unable to sign in right now. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleMockReset = () => {
    const emailError = validateField('email', email);
    if (emailError) {
      setTouched((prev) => ({ ...prev, email: true }));
      setErrors((prev) => ({ ...prev, email: emailError }));
      return;
    }
    setResetSent(true);
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to continue your career roadmap and skill progress"
      footer={
        <p className="text-center text-sm text-dark-400">
          New to CareerPilot?{' '}
          <Link
            to="/signup"
            className="font-semibold text-primary-400 hover:text-primary-300 transition-colors"
          >
            Create an account
          </Link>
        </p>
      }
    >
      {statusMessage && (
        <div
          className={`mb-5 flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-sm animate-fade-in ${
            statusMessage.type === 'success'
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
              : 'border-red-500/30 bg-red-500/10 text-red-300'
          }`}
          role={statusMessage.type === 'error' ? 'alert' : 'status'}
        >
          {statusMessage.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" />
          ) : (
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-red-400" aria-hidden="true" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <Input
          label="Email address"
          type="email"
          name="email"
          value={email}
          onChange={handleEmailChange}
          onBlur={() => handleBlur('email', email)}
          error={touched.email ? errors.email : undefined}
          placeholder="alex.chen@university.edu"
          leftIcon={<Mail className="w-4 h-4" />}
          autoComplete="email"
          disabled={loading}
          className="rounded-xl bg-dark-950/60 text-sm"
        />

        <PasswordInput
          label="Password"
          name="password"
          value={password}
          onChange={handlePasswordChange}
          onBlur={() => handleBlur('password', password)}
          error={touched.password ? errors.password : undefined}
          placeholder="Enter your password"
          autoComplete="current-password"
          disabled={loading}
        />

        <div className="flex items-center justify-between gap-2 pt-0.5">
          <label className="inline-flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              disabled={loading}
              className="h-4 w-4 rounded border-dark-600 bg-dark-950 text-primary-600 focus:ring-primary-500 focus:ring-offset-0 accent-primary-600"
            />
            <span className="text-sm text-dark-300">Remember me</span>
          </label>

          <button
            type="button"
            onClick={() => {
              setShowForgotPanel((prev) => !prev);
              setResetSent(false);
            }}
            className="text-sm font-medium text-primary-400 hover:text-primary-300 transition-colors cursor-pointer"
          >
            Forgot password?
          </button>
        </div>

        {showForgotPanel && (
          <div className="rounded-xl border border-primary-500/25 bg-primary-500/8 p-3.5 text-xs text-dark-300 space-y-2 animate-slide-down">
            {resetSent ? (
              <p className="text-emerald-300 font-medium">
                Preview notice: In production, a reset link would be sent to{' '}
                <span className="font-mono">{email.trim()}</span>. No email is sent in mock UI mode.
              </p>
            ) : (
              <>
                <p>
                  Enter your university email above to preview a password reset request (mock UI only).
                </p>
                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowForgotPanel(false)}
                    className="text-dark-400 hover:text-dark-200 cursor-pointer"
                  >
                    Dismiss
                  </button>
                  <button
                    type="button"
                    onClick={handleMockReset}
                    className="font-semibold text-primary-400 hover:text-primary-300 cursor-pointer"
                  >
                    Preview Reset
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        <Button
          type="submit"
          fullWidth
          size="lg"
          loading={loading}
          rightIcon={!loading ? <ArrowRight className="w-4 h-4" /> : null}
          className="mt-2"
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </Button>
      </form>

      <div className="mt-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-dark-700" />
        <span className="text-xs font-medium text-dark-500">Demo student access</span>
        <div className="h-px flex-1 bg-dark-700" />
      </div>

      <p className="mt-3 text-center text-xs text-dark-400 leading-relaxed">
        Enter any valid email and an 8+ character password to explore the student dashboard. Passwords are never saved.
      </p>
    </AuthShell>
  );
};

export default Login;
