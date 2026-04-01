import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(form);
      navigate('/dashboard');
    } catch (apiError) {
      setError(apiError.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-100 via-white to-slate-200 p-4">
      <form className="w-full max-w-md card" onSubmit={onSubmit}>
        <h1 className="text-2xl font-bold">Welcome Back</h1>
        <p className="mb-6 text-sm text-slate-500">Sign in to coordinate disaster relief operations.</p>

        {error && <p className="mb-4 rounded-lg bg-rose-100 p-2 text-sm text-rose-700">{error}</p>}

        <div className="space-y-4">
          <input
            className="input"
            type="email"
            name="email"
            placeholder="Email"
            onChange={onChange}
            value={form.email}
            required
          />
          <input
            className="input"
            type="password"
            name="password"
            placeholder="Password"
            onChange={onChange}
            value={form.password}
            required
          />
        </div>

        <button className="btn-primary mt-5 w-full" disabled={loading}>
          {loading ? 'Signing in...' : 'Login'}
        </button>

        <p className="mt-4 text-center text-sm text-slate-600">
          No account?{' '}
          <Link className="font-semibold text-brand-700" to="/register">
            Register here
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
