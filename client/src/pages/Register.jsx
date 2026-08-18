import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', role: 'tenant' });
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const user = await register(form);
      navigate(user.role === 'landlord' ? '/landlord' : '/tenant');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-16 bg-white p-8 rounded-lg border border-gray-200">
      <h1 className="text-xl font-medium mb-6">Create an account</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" placeholder="Full name" value={form.name} onChange={handleChange}
          className="w-full border border-gray-300 rounded-md px-3 py-2" required />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange}
          className="w-full border border-gray-300 rounded-md px-3 py-2" required />
        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange}
          className="w-full border border-gray-300 rounded-md px-3 py-2" />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange}
          className="w-full border border-gray-300 rounded-md px-3 py-2" required minLength={6} />
        <select name="role" value={form.role} onChange={handleChange}
          className="w-full border border-gray-300 rounded-md px-3 py-2">
          <option value="tenant">I'm looking to rent (Tenant)</option>
          <option value="landlord">I'm listing property (Landlord)</option>
        </select>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button type="submit" className="w-full bg-teal-600 text-white py-2 rounded-md hover:bg-teal-700">
          Create account
        </button>
      </form>
      <p className="text-sm text-gray-500 mt-4">
        Already have an account? <Link to="/login" className="text-teal-700">Log in</Link>
      </p>
    </div>
  );
}
