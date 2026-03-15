import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ServiceCard from '../components/ServiceCard';

function AdminListingsPage() {
  const navigate = useNavigate();
  const [services, setServices] = useState([]);

  useEffect(() => {
    const storedServices = JSON.parse(localStorage.getItem('user_services') || '[]');
    setServices(storedServices);
  }, []);

  const handleDeleteService = (serviceId) => {
    if (!window.confirm('Delete this listing permanently?')) return;

    const storedServices = JSON.parse(localStorage.getItem('user_services') || '[]');
    const updated = storedServices.filter((service) => service.id !== serviceId);
    localStorage.setItem('user_services', JSON.stringify(updated));
    setServices(updated);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-bg-primary)' }}>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <h1 className="text-3xl font-bold" style={{ color: 'var(--color-text-primary)' }}>Admin Listings Panel</h1>
            <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>Only admin can add or delete listings.</p>
          </div>
          <button
            onClick={() => navigate('/add-service')}
            className="px-5 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600"
          >
            Add Listing
          </button>
        </div>

        {services.length === 0 ? (
          <div className="rounded-2xl border p-8 text-center" style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-bg-secondary)' }}>
            <p style={{ color: 'var(--color-text-secondary)' }}>No user-added listings available.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div key={service.id} className="relative group">
                <ServiceCard service={service} />
                <button
                  onClick={() => handleDeleteService(service.id)}
                  className="absolute top-3 right-3 p-2 rounded-lg bg-red-600 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Delete listing"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default AdminListingsPage;
