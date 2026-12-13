import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowRight, CheckCircle2, Mail, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import AuthShell from '../../components/auth/AuthShell';
import PasswordInput from '../../components/auth/PasswordInput';
import PasswordStrength from '../../components/auth/PasswordStrength';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Signup = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const redirectTimerRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const validateField = (name, value, nextData = formData) => {
    switch (name) {
      case 'name': {
        const trimmed = value.trim();
        if (!trimmed) return 'Full name is required.';
        if (trimmed.length < 2) return 'Name must be at least 2 characters.';
        return '';
      }
      case 'email': {
        const trimmed = value.trim();
        if (!trimmed) return 'Email address is required.';
        if (!EMAIL_REGEX.test(trimmed)) return 'Enter a valid email address (e.g. you@university.edu).';
        return '';
      }
      case 'password': {
        if (!value) return 'Password is required.';
        if (value.length < 8) return 'Password must be at least 8 characters.';
        return '';
      }
      case 'confirmPassword': {
        if (!value) return 'Please confirm your password.';
        if (value !== nextData.password) return 'Passwords do not match.';
        return '';
      }
      case 'acceptTerms': {
        if (!value) return 'You must agree to the Terms of Service and Privacy Policy.';
        return '';
      }
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    const fieldValue = type === 'checkbox' ? checked : value;
    const nextData = { ...formData, [name]: fieldValue };
    setFormData(nextData);

    if (statusMessage?.type === 'error') setStatusMessage(null);

    if (touched[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, fieldValue, nextData),
      }));
    }

    if (name === 'password' && touched.confirmPassword) {
      setErrors((prev) => ({
        ...prev,
        confirmPassword: validateField('confirmPassword', nextData.confirmPassword, nextData),
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, type, value, checked } = e.target;
    const fieldValue = type === 'checkbox' ? checked : value;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, fieldValue, formData),
    }));
  };

  const validateAll = () => {
    const nextErrors = {};
    const fields = ['name', 'email', 'password', 'confirmPassword', 'acceptTerms'];
    fields.forEach((field) => {
      const msg = validateField(field, formData[field], formData);
      if (msg) nextErrors[field] = msg;
    });

    setErrors(nextErrors);
    setTouched({
      name: true,
      email: true,
      password: true,
      confirmPassword: true,
      acceptTerms: true,
    });
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateAll()) {
      setStatusMessage({
        type: 'error',
        text: 'Please review the highlighted fields to create your account.',
      });
      return;
    }

    setLoading(true);
    setStatusMessage(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 600));

      await signup({
        name: formData.name.trim(),
        email: formData.email.trim(),
      });

      setStatusMessage({
        type: 'success',
        text: 'Account created (mock preview). Starting student onboarding...',
      });

      redirectTimerRef.current = setTimeout(() => {
        navigate('/onboarding');
      }, 500);
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'Unable to create your account right now. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create your student account"
      subtitle="Start building your personalized career & internship roadmap"
      footer={
        <p className="text-center text-sm text-dark-400">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-primary-400 hover:text-primary-300 transition-colors"
          >
            Sign in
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
          label="Full name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.name ? errors.name : undefined}
          placeholder="Alex Chen"
          leftIcon={<User className="w-4 h-4" />}
          autoComplete="name"
          disabled={loading}
          className="rounded-xl bg-dark-950/60 text-sm"
        />

        <Input
          label="Email address"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur}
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
          value={formData.password}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.password ? errors.password : undefined}
          placeholder="Create a strong password"
          autoComplete="new-password"
          disabled={loading}
        />

        <PasswordStrength password={formData.password} />

        <PasswordInput
          label="Confirm password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.confirmPassword ? errors.confirmPassword : undefined}
          placeholder="Re-enter your password"
          autoComplete="new-password"
          disabled={loading}
        />

        <div>
          <label className="flex items-start gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              name="acceptTerms"
              checked={formData.acceptTerms}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={loading}
              className="mt-0.5 h-4 w-4 rounded border-dark-600 bg-dark-950 text-primary-600 focus:ring-primary-500 focus:ring-offset-0 accent-primary-600 shrink-0"
              aria-invalid={touched.acceptTerms && errors.acceptTerms ? 'true' : 'false'}
            />
            <span className="text-xs leading-relaxed text-dark-400">
              I agree to the{' '}
              <Link to="/terms" className="text-primary-400 hover:text-primary-300 underline underline-offset-2">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link to="/privacy" className="text-primary-400 hover:text-primary-300 underline underline-offset-2">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {touched.acceptTerms && errors.acceptTerms && (
            <p className="mt-1.5 text-xs font-medium text-red-400" role="alert">
              {errors.acceptTerms}
            </p>
          )}
        </div>

        <Button
          type="submit"
          fullWidth
          size="lg"
          loading={loading}
          rightIcon={!loading ? <ArrowRight className="w-4 h-4" /> : null}
          className="mt-1"
        >
          {loading ? 'Creating account...' : 'Create Account'}
        </Button>
      </form>
    </AuthShell>
  );
};

export default Signup;
