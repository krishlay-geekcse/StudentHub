import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ServiceCard from '../components/ServiceCard';
import { useAuth } from '../contexts/AuthContext';

function MyServicesPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [userServices, setUserServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUserServices = () => {
      try {
        const storedServices = JSON.parse(localStorage.getItem('user_services') || '[]');
        // Filter services created by current user
        const myServices = storedServices.filter(service => service.createdBy === user?.id);
        setUserServices(myServices);
      } catch (error) {
        console.error('Error loading user services:', error);
      } finally {
        setLoading(false);
      }
    };

    loadUserServices();
  }, [user]);

  const handleDeleteService = (serviceId) => {
    if (confirm('Are you sure you want to delete this service?')) {
      try {
        const storedServices = JSON.parse(localStorage.getItem('user_services') || '[]');
        const updatedServices = storedServices.filter(service => service.id !== serviceId);
        localStorage.setItem('user_services', JSON.stringify(updatedServices));
        setUserServices(prev => prev.filter(service => service.id !== serviceId));
      } catch (error) {
        console.error('Error deleting service:', error);
        alert('Failed to delete service. Please try again.');
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0f]">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-white/60">Loading your services...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Navbar />

      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
      </div>

      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">My Listings</h1>
              <p className="text-white/60">Manage your service listings on StudentHub</p>
            </div>
            <button
              onClick={() => navigate('/add-service')}
              className="flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg shadow-indigo-500/20"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span className="hidden sm:inline">Add New Service</span>
              <span className="sm:hidden">Add</span>
            </button>
          </div>

          <div className="flex items-center gap-4 text-sm text-white/40">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span>{userServices.length} Total Services</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span>{userServices.filter(s => !s.isVerified).length} Pending Review</span>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        {userServices.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {userServices.map((service) => (
              <div key={service.id} className="relative group">
                <ServiceCard service={service} />

                {/* Action Buttons Overlay */}
                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  {!service.isVerified && (
                    <div className="px-2 py-1 bg-yellow-500/90 backdrop-blur-sm text-yellow-100 text-xs font-semibold rounded-lg">
                      Pending Review
                    </div>
                  )}
                  <button
                    onClick={() => handleDeleteService(service.id)}
                    className="p-2 bg-red-500/90 backdrop-blur-sm text-white rounded-lg hover:bg-red-600/90 transition-colors"
                    title="Delete service"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No services listed yet</h3>
            <p className="text-white/60 mb-8 max-w-md mx-auto">
              Start by adding your first service listing. Help fellow students discover what you have to offer!
            </p>
            <button
              onClick={() => navigate('/add-service')}
              className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg shadow-indigo-500/20"
            >
              Add Your First Service
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default MyServicesPage;