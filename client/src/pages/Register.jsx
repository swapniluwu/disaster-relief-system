import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const roleOptions = [
  { value: 'citizen', label: 'Citizen' },
  { value: 'volunteer', label: 'Volunteer' },
  { value: 'ngo', label: 'NGO' }
];

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: 'citizen'
  });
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
      await register(form);
      navigate('/dashboard');
    } catch (apiError) {
      setError(apiError.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 via-white to-brand-100 p-4">
      <form className="w-full max-w-lg card" onSubmit={onSubmit}>
        <h1 className="text-2xl font-bold">Create Account</h1>
        <p className="mb-6 text-sm text-slate-500">Join the coordinated relief network.</p>

        {error && <p className="mb-4 rounded-lg bg-rose-100 p-2 text-sm text-rose-700">{error}</p>}

        <div className="grid gap-4 sm:grid-cols-2">
          <input className="input sm:col-span-2" name="name" placeholder="Full name" onChange={onChange} value={form.name} required />
          <input className="input" type="email" name="email" placeholder="Email" onChange={onChange} value={form.email} required />
          <input className="input" name="phone" placeholder="Phone" onChange={onChange} value={form.phone} />
          <input className="input" type="password" name="password" placeholder="Password" onChange={onChange} value={form.password} required />
          <select className="input" name="role" value={form.role} onChange={onChange}>
            {roleOptions.map((role) => (
              <option key={role.value} value={role.value}>
                {role.label}
              </option>
            ))}
          </select>
        </div>

        <button className="btn-primary mt-5 w-full" disabled={loading}>
          {loading ? 'Creating account...' : 'Register'}
        </button>

        <p className="mt-4 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link className="font-semibold text-brand-700" to="/login">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
