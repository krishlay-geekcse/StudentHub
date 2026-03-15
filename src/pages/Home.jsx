import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AIChatWidget from '../components/AIChatWidget';
import ServiceCard from '../components/ServiceCard';
import MapComponent from '../components/MapComponent';
import BrandLogo from '../components/ui/BrandLogo';
import { SERVICE_CATEGORIES, COLLEGES, DEMO_SERVICES, getCollegeById, getServicesByCollege } from '../constants/serviceData';
import { useAuth } from '../contexts/AuthContext';

function Home() {
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const [selectedState, setSelectedState] = useState('');
  const [selectedCollegeId, setSelectedCollegeId] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCollegeModal, setShowCollegeModal] = useState(true);

  // Get unique states from colleges data
  const states = useMemo(() => {
    const uniqueStates = [...new Set(COLLEGES.map(college => college.state))];
    return uniqueStates.sort();
  }, []);

  // Filter colleges based on selected state and search query
  const filteredColleges = useMemo(() => {
    let colleges = COLLEGES;

    if (selectedState) {
      colleges = colleges.filter(college => college.state === selectedState);
    }

    if (searchQuery) {
      colleges = colleges.filter(college =>
        college.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        college.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        college.city.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return colleges;
  }, [selectedState, searchQuery]);

  const college = useMemo(() => getCollegeById(selectedCollegeId), [selectedCollegeId]);
  const nearbyServices = useMemo(() => {
    if (!selectedCollegeId) return [];
    return getServicesByCollege(selectedCollegeId).slice(0, 6);
  }, [selectedCollegeId]);

  const handleCollegeSelect = (collegeId) => {
    setSelectedCollegeId(collegeId);
    setShowCollegeModal(false);
  };

  const handleCategoryClick = (categoryId) => {
    navigate(`/services?category=${categoryId}&college=${selectedCollegeId}`);
  };

  const handleViewAllServices = () => {
    navigate('/services', { state: { collegeId: selectedCollegeId } });
  };

  const resetFilters = () => {
    setSelectedState('');
    setSearchQuery('');
  };

  // College Selection Landing Page
  if (showCollegeModal) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0">
          <div className="absolute top-0 -left-4 w-96 h-96 bg-purple-600/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse"></div>
          <div className="absolute top-0 -right-4 w-96 h-96 bg-indigo-600/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse"></div>
          <div className="absolute -bottom-8 left-20 w-96 h-96 bg-blue-600/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse"></div>
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]"></div>

        <div className="relative min-h-screen flex flex-col items-center justify-center px-4 py-12">
          {/* Logo & Title */}
          <div className="text-center mb-10">
            <BrandLogo size="xl" showWordmark centered textTone="light" className="mb-4" />
            <p className="text-lg text-white/50 max-w-md mx-auto">
              Everything a student needs near campus
            </p>
          </div>

          {/* Main Selection Card */}
          <div className="w-full max-w-2xl">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl blur-lg opacity-20"></div>
              <div className="relative bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-3xl p-8">

                {/* Header */}
                <div className="mb-8 text-center">
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs font-semibold text-green-500 uppercase tracking-wider">Find Your College</span>
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-2">Choose Your Location</h2>
                  <p className="text-white/40">Select your state and college to discover nearby services</p>
                </div>

                {/* Search Bar */}
                <div className="mb-6">
                  <div className="relative">
                    <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                      type="text"
                      placeholder="Search colleges by name or city..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all"
                    />
                  </div>
                </div>

                {/* State Filter */}
                <div className="mb-6">
                  <label className="block text-white/60 text-sm font-medium mb-2">Filter by State</label>
                  <div className="flex gap-3">
                    <select
                      value={selectedState}
                      onChange={(e) => setSelectedState(e.target.value)}
                      className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all"
                    >
                      <option value="" className="bg-gray-800">All States</option>
                      {states.map((state) => (
                        <option key={state} value={state} className="bg-gray-800">{state}</option>
                      ))}
                    </select>
                    {(selectedState || searchQuery) && (
                      <button
                        onClick={resetFilters}
                        className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white/60 hover:text-white hover:bg-white/10 transition-all"
                        title="Clear filters"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    )}
                  </div>
                </div>

                {/* Colleges List */}
                <div className="space-y-2 sm:space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
                  {filteredColleges.length > 0 ? (
                    filteredColleges.map((col) => {
                      const serviceCount = DEMO_SERVICES.filter(s => s.collegeNearby === col.id).length;
                      return (
                        <button
                          key={col.id}
                          onClick={() => handleCollegeSelect(col.id)}
                          className="w-full p-4 sm:p-5 bg-white/5 border border-white/10 rounded-xl text-left hover:bg-white/10 hover:border-indigo-500/50 transition-all group"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-1">
                                <p className="text-white font-semibold group-hover:text-indigo-400 transition-colors">
                                  {col.shortName}
                                </p>
                                <span className="px-2 py-1 bg-indigo-500/20 text-indigo-400 text-xs rounded-full">
                                  {col.state}
                                </span>
                              </div>
                              <p className="text-white/40 text-sm">{col.area}, {col.city}</p>
                              <p className="text-white/30 text-xs mt-1">{serviceCount} services available</p>
                            </div>
                            <svg className="w-5 h-5 text-white/30 group-hover:text-indigo-400 transition-colors flex-shrink-0 ml-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </div>
                        </button>
                      );
                    })
                  ) : (
                    <div className="text-center py-8">
                      <svg className="w-12 h-12 text-white/20 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      <p className="text-white/40">No colleges found matching your search</p>
                      <p className="text-white/30 text-sm mt-1">Try adjusting your filters or search terms</p>
                    </div>
                  )}
                </div>

                {/* Quick Stats */}
                {filteredColleges.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-white/10">
                    <div className="flex items-center justify-center gap-6 text-center">
                      <div>
                        <p className="text-xl font-bold text-white">{filteredColleges.length}</p>
                        <p className="text-xs text-white/40 uppercase tracking-wider">Colleges</p>
                      </div>
                      <div className="w-px h-8 bg-white/10"></div>
                      <div>
                        <p className="text-xl font-bold text-white">{states.length}</p>
                        <p className="text-xs text-white/40 uppercase tracking-wider">States</p>
                      </div>
                      <div className="w-px h-8 bg-white/10"></div>
                      <div>
                        <p className="text-xl font-bold text-white">{DEMO_SERVICES.length}+</p>
                        <p className="text-xs text-white/40 uppercase tracking-wider">Services</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Custom Scrollbar Styles */}
        <style jsx>{`
          .custom-scrollbar::-webkit-scrollbar {
            width: 6px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: rgba(255, 255, 255, 0.05);
            border-radius: 3px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: rgba(99, 102, 241, 0.5);
            border-radius: 3px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: rgba(99, 102, 241, 0.7);
          }
        `}</style>
      </div>
    );
  }

  // Main Home Page (after college selection)
  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Navbar college={college} />

      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
      </div>

      {/* Hero Section */}
      <section className="relative border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-semibold text-green-500 uppercase tracking-wider">Live in {college?.city}, {college?.state}</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 leading-tight">
                Find Everything Near
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                  {college?.shortName}
                </span>
              </h1>
              <p className="text-lg text-white/50 mb-8 max-w-lg">
                Discover PGs, restaurants, mess services, and more around your college campus in {college?.area}.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={handleViewAllServices}
                  className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg shadow-indigo-500/20"
                >
                  Explore Services
                </button>
              </div>
            </div>

            {/* Map Preview */}
            <div className="hidden lg:block">
              {college && (
                <MapComponent
                  center={[college.latitude, college.longitude]}
                  zoom={14}
                  services={nearbyServices}
                  college={college}
                  height="400px"
                  onMarkerClick={(service) => navigate(`/service/${service.id}`)}
                />
              )}
            </div>
          </div>

          {/* Mobile Map Preview */}
          <div className="lg:hidden mt-8">
            {college && (
              <MapComponent
                center={[college.latitude, college.longitude]}
                zoom={13}
                services={nearbyServices}
                college={college}
                height="250px"
                onMarkerClick={(service) => navigate(`/service/${service.id}`)}
              />
            )}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="relative py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 sm:mb-3">Browse by Category</h2>
            <p className="text-white/50 text-sm sm:text-base">Find exactly what you need around campus</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {SERVICE_CATEGORIES.map((cat) => {
              const count = DEMO_SERVICES.filter(s => s.collegeNearby === selectedCollegeId && s.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryClick(cat.id)}
                  className="group relative bg-white/[0.03] border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:bg-white/[0.06] transition-all text-left overflow-hidden"
                >
                  <div className={`absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-to-br ${cat.color} opacity-10 blur-2xl group-hover:opacity-20 transition-opacity`}></div>
                  <div className={`w-10 h-10 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-white shadow-lg mb-3 sm:mb-4`}>
                    <span className="text-lg sm:text-2xl font-bold">{cat.name.charAt(0)}</span>
                  </div>
                  <h3 className="text-white font-semibold text-sm sm:text-base mb-0.5 sm:mb-1 group-hover:text-indigo-400 transition-colors line-clamp-1">
                    {cat.name}
                  </h3>
                  <p className="text-white/40 text-xs sm:text-sm">{count} listings</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Nearby Services Section */}
      {nearbyServices.length > 0 && (
        <section className="relative py-12 sm:py-16 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6 sm:mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">Nearby Services</h2>
                <p className="text-white/50 text-sm sm:text-base">Popular services near {college?.shortName}</p>
              </div>
              <button
                onClick={handleViewAllServices}
                className="hidden sm:flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-medium"
              >
                View All
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {nearbyServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>

            <div className="mt-6 sm:mt-8 text-center sm:hidden">
              <button
                onClick={handleViewAllServices}
                className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white font-semibold rounded-xl"
              >
                View All Services
              </button>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="relative py-12 sm:py-16 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 blur-3xl"></div>
            <div className="relative bg-white/[0.03] border border-white/10 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">
                Own a Business Near Campus?
              </h2>
              <p className="text-white/50 mb-6 sm:mb-8 max-w-lg mx-auto text-sm sm:text-base">
                List your service on StudentHub and reach thousands of students looking for services like yours.
              </p>
              <button
                onClick={() => navigate(isAdmin ? '/add-service' : '/admin/login')}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg shadow-indigo-500/20"
              >
                {isAdmin ? 'List Your Business Free' : 'Admin Listing Access'}
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <AIChatWidget />
    </div>
  );
}

export default Home;
