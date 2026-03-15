import { useState, useMemo, useEffect } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ServiceCard from '../components/ServiceCard';
import MapComponent from '../components/MapComponent';
import { SERVICE_CATEGORIES, COLLEGES, DEMO_SERVICES, getCollegeById } from '../constants/serviceData';

function ServiceListPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const collegeId = location.state?.collegeId || searchParams.get('college') || 'geu';
  const categoryFromUrl = searchParams.get('category') || '';

  const [selectedCategory, setSelectedCategory] = useState(categoryFromUrl);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('distance');
  const [priceRange, setPriceRange] = useState([0, 15000]);
  const [minRating, setMinRating] = useState(0);
  const [showMap, setShowMap] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [userServices, setUserServices] = useState([]);

  const college = getCollegeById(collegeId);

  // Load user services from localStorage
  useEffect(() => {
    const storedServices = JSON.parse(localStorage.getItem('user_services') || '[]');
    setUserServices(storedServices);
  }, []);

  // Handle success message from Add Service
  useEffect(() => {
    if (location.state?.message) {
      // Show success notification (you could implement a toast system here)
      console.log(location.state.message);
    }
  }, [location.state]);

  useEffect(() => {
    if (categoryFromUrl) {
      setSelectedCategory(categoryFromUrl);
    }
  }, [categoryFromUrl]);

  const filteredServices = useMemo(() => {
    // Combine demo services with user services
    const allServices = [
      ...DEMO_SERVICES.filter(s => s.collegeNearby === collegeId),
      ...userServices.filter(s => s.collegeNearby === collegeId)
    ];

    let services = allServices;

    if (selectedCategory) {
      services = services.filter(s => s.category === selectedCategory);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      services = services.filter(s =>
        s.name.toLowerCase().includes(query) ||
        s.description.toLowerCase().includes(query) ||
        s.address.toLowerCase().includes(query)
      );
    }

    if (minRating > 0) {
      services = services.filter(s => parseFloat(s.rating) >= minRating);
    }

    services = services.filter(s => {
      const price = s.monthlyRent || s.foodCost || s.priceRange?.max || 0;
      return price >= priceRange[0] && (priceRange[1] === 15000 || price <= priceRange[1]);
    });

    services.sort((a, b) => {
      switch (sortBy) {
        case 'distance':
          return a.distance - b.distance;
        case 'price_low':
          return (a.monthlyRent || a.priceRange?.min || 0) - (b.monthlyRent || b.priceRange?.min || 0);
        case 'price_high':
          return (b.monthlyRent || b.priceRange?.max || 0) - (a.monthlyRent || a.priceRange?.max || 0);
        case 'rating':
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

    return services;
  }, [collegeId, selectedCategory, searchQuery, sortBy, priceRange, minRating, userServices]);

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId === selectedCategory ? '' : catId);
    if (catId === selectedCategory) {
      searchParams.delete('category');
    } else {
      searchParams.set('category', catId);
    }
    setSearchParams(searchParams);
  };

  const handleMarkerClick = (service) => {
    navigate(`/service/${service.id}`);
  };

  const resetFilters = () => {
    setSelectedCategory('');
    setSearchQuery('');
    setSortBy('distance');
    setPriceRange([0, 15000]);
    setMinRating(0);
    searchParams.delete('category');
    setSearchParams(searchParams);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Navbar college={college} />

      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
      </div>

      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
            Services near {college?.shortName || 'Your College'}
          </h1>
          <p className="text-white/50 text-sm sm:text-base">
            Found {filteredServices.length} services in {college?.area || 'your area'}
          </p>
        </div>

        {/* Search and Controls */}
        <div className="flex flex-col gap-3 sm:gap-4 mb-4 sm:mb-6">
          {/* Search Bar */}
          <div className="relative">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search services, places..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 sm:py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 text-sm sm:text-base"
            />
          </div>

          {/* Controls Row */}
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="flex-1 sm:flex-none px-4 py-3 sm:py-3.5 bg-white/5 border border-white/10 rounded-xl text-white appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500/50 sm:min-w-[180px] text-sm sm:text-base"
            >
              <option value="distance" className="bg-[#1a1a2e]">Sort by Distance</option>
              <option value="rating" className="bg-[#1a1a2e]">Sort by Rating</option>
              <option value="price_low" className="bg-[#1a1a2e]">Price: Low to High</option>
              <option value="price_high" className="bg-[#1a1a2e]">Price: High to Low</option>
            </select>

            {/* Toggle Buttons */}
            <div className="flex gap-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex-1 sm:flex-none px-4 py-3 sm:py-3.5 rounded-xl font-medium transition-all flex items-center justify-center gap-2 text-sm sm:text-base ${
                  showFilters
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white/5 border border-white/10 text-white/70 hover:text-white'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                <span className="sm:inline">Filters</span>
              </button>
              <button
                onClick={() => setShowMap(!showMap)}
                className={`flex-1 sm:flex-none px-4 py-3 sm:py-3.5 rounded-xl font-medium transition-all flex items-center justify-center gap-2 text-sm sm:text-base ${
                  showMap
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white/5 border border-white/10 text-white/70 hover:text-white'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                <span className="sm:inline">Map</span>
              </button>
            </div>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="bg-white/[0.03] border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 mb-4 sm:mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold text-sm sm:text-base">Filters</h3>
              <button
                onClick={resetFilters}
                className="text-indigo-400 hover:text-indigo-300 text-xs sm:text-sm font-medium"
              >
                Reset All
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {/* Rating Filter */}
              <div>
                <label className="block text-xs sm:text-sm text-white/60 mb-2">Minimum Rating</label>
                <div className="flex flex-wrap gap-2">
                  {[0, 3, 3.5, 4, 4.5].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setMinRating(rating)}
                      className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                        minRating === rating
                          ? 'bg-amber-500 text-white'
                          : 'bg-white/5 text-white/60 hover:bg-white/10'
                      }`}
                    >
                      {rating === 0 ? 'All' : `${rating}+`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="sm:col-span-2 lg:col-span-1">
                <label className="block text-xs sm:text-sm text-white/60 mb-2">
                  Price Range: ₹{priceRange[0]} - {priceRange[1] === 15000 ? '15000+' : `₹${priceRange[1]}`}
                </label>
                <input
                  type="range"
                  min="0"
                  max="15000"
                  step="1000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className="w-full accent-indigo-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-4 sm:mb-6 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 snap-x snap-mandatory">
          <button
            onClick={() => handleCategoryChange('')}
            className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all shrink-0 snap-start ${
              !selectedCategory
                ? 'bg-indigo-600 text-white'
                : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-white/10'
            }`}
          >
            All Categories
          </button>
          {SERVICE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all flex items-center gap-2 shrink-0 snap-start ${
                selectedCategory === cat.id
                  ? `bg-gradient-to-r ${cat.color} text-white`
                  : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Map Section */}
        {showMap && college && (
          <div className="mb-6 sm:mb-8">
            <MapComponent
              center={[college.latitude, college.longitude]}
              zoom={15}
              services={filteredServices}
              college={college}
              onMarkerClick={handleMarkerClick}
              height="300px"
            />
          </div>
        )}

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 sm:py-16">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">No services found</h3>
            <p className="text-white/50 mb-4 text-sm sm:text-base">Try adjusting your filters or search query</p>
            <button
              onClick={resetFilters}
              className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors text-sm sm:text-base"
            >
              Clear Filters
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default ServiceListPage;
