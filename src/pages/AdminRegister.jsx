import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import BrandLogo from '../components/ui/BrandLogo';

function AdminRegister() {
  const navigate = useNavigate();
  const { adminRegister } = useAuth();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    accessKey: '',
  });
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

    if (!formData.fullName || !formData.email || !formData.password || !formData.confirmPassword || !formData.accessKey) {
      setError('Please fill in all fields');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setIsLoading(true);
    const result = await adminRegister(formData);
    setIsLoading(false);

    if (!result.success) {
      setError(result.error || 'Admin registration failed');
      return;
    }

    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: 'var(--color-bg-primary)' }}>
      <div className="w-full max-w-md rounded-2xl border p-6 sm:p-8" style={{ backgroundColor: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
        <BrandLogo size="lg" showWordmark textTone="auto" className="mb-4" />
        <p className="text-xs uppercase tracking-[0.2em] font-semibold" style={{ color: 'var(--color-text-tertiary)' }}>Admin</p>
        <h1 className="text-2xl font-bold mt-2" style={{ color: 'var(--color-text-primary)' }}>Register Admin</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--color-text-secondary)' }}>Only admins can manage listing add/delete operations.</p>

        {error && (
          <div className="mt-4 rounded-xl border px-3 py-2 text-sm" style={{ borderColor: 'rgba(239, 68, 68, 0.4)', color: '#ef4444' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3 mt-5">
          <input name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Full name" className="w-full px-3 py-2.5 rounded-xl border" style={{ backgroundColor: 'var(--form-bg)', borderColor: 'var(--form-border)', color: 'var(--form-text)' }} />
          <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Admin email" className="w-full px-3 py-2.5 rounded-xl border" style={{ backgroundColor: 'var(--form-bg)', borderColor: 'var(--form-border)', color: 'var(--form-text)' }} />
          <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Password" className="w-full px-3 py-2.5 rounded-xl border" style={{ backgroundColor: 'var(--form-bg)', borderColor: 'var(--form-border)', color: 'var(--form-text)' }} />
          <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="Confirm password" className="w-full px-3 py-2.5 rounded-xl border" style={{ backgroundColor: 'var(--form-bg)', borderColor: 'var(--form-border)', color: 'var(--form-text)' }} />
          <input name="accessKey" value={formData.accessKey} onChange={handleChange} placeholder="Admin access key" className="w-full px-3 py-2.5 rounded-xl border" style={{ backgroundColor: 'var(--form-bg)', borderColor: 'var(--form-border)', color: 'var(--form-text)' }} />

          <button type="submit" disabled={isLoading} className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 disabled:opacity-60">
            {isLoading ? 'Creating admin...' : 'Create Admin'}
          </button>
        </form>

        <div className="mt-5 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
          <p>Already an admin? <Link to="/admin/login" className="text-indigo-500">Login</Link></p>
          <p className="mt-1">Student account? <Link to="/login" className="text-indigo-500">Go to student login</Link></p>
        </div>
      </div>
    </div>
  );
}

export default AdminRegister;
