import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import BrandLogo from '../components/ui/BrandLogo';

function AdminLogin() {
  const navigate = useNavigate();
  const { adminLogin } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    const result = await adminLogin(formData.email, formData.password);
    setIsLoading(false);

    if (!result.success) {
      setError(result.error || 'Admin login failed');
      return;
    }

    navigate('/admin/listings');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: 'var(--color-bg-primary)' }}>
      <div className="w-full max-w-md rounded-2xl border p-6 sm:p-8" style={{ backgroundColor: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
        <BrandLogo size="lg" showWordmark textTone="auto" className="mb-4" />
        <p className="text-xs uppercase tracking-[0.2em] font-semibold" style={{ color: 'var(--color-text-tertiary)' }}>Admin</p>
        <h1 className="text-2xl font-bold mt-2" style={{ color: 'var(--color-text-primary)' }}>Admin Login</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--color-text-secondary)' }}>Login to manage all service listings.</p>

        {error && (
          <div className="mt-4 rounded-xl border px-3 py-2 text-sm" style={{ borderColor: 'rgba(239, 68, 68, 0.4)', color: '#ef4444' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3 mt-5">
          <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Admin email" className="w-full px-3 py-2.5 rounded-xl border" style={{ backgroundColor: 'var(--form-bg)', borderColor: 'var(--form-border)', color: 'var(--form-text)' }} />
          <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Password" className="w-full px-3 py-2.5 rounded-xl border" style={{ backgroundColor: 'var(--form-bg)', borderColor: 'var(--form-border)', color: 'var(--form-text)' }} />

          <button type="submit" disabled={isLoading} className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 disabled:opacity-60">
            {isLoading ? 'Signing in...' : 'Login as Admin'}
          </button>
        </form>

        <div className="mt-5 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
          <p>No admin account? <Link to="/admin/register" className="text-indigo-500">Register admin</Link></p>
          <p className="mt-1">Student account? <Link to="/login" className="text-indigo-500">Go to student login</Link></p>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
