import { useNavigate } from 'react-router-dom';
import { SERVICE_CATEGORIES } from '../constants/serviceData';

function ServiceCard({ service, compact = false }) {
  const navigate = useNavigate();

  const category = SERVICE_CATEGORIES.find(c => c.id === service.category);

  const formatPrice = () => {
    if (service.monthlyRent) {
      return `₹${service.monthlyRent.toLocaleString()}/month`;
    }
    if (service.foodCost) {
      return `₹${service.foodCost.toLocaleString()}/month`;
    }
    if (service.priceRange && service.priceRange.min > 0) {
      return `₹${service.priceRange.min} - ₹${service.priceRange.max}`;
    }
    return 'Contact for price';
  };

  const handleClick = () => {
    navigate(`/service/${service.id}`);
  };

  if (compact) {
    return (
      <div
        onClick={handleClick}
        className="group bg-white/[0.03] backdrop-blur-sm border border-white/10 rounded-xl p-3 sm:p-4 hover:bg-white/[0.06] transition-all cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br ${category?.color || 'from-gray-500 to-gray-600'} flex items-center justify-center text-white shadow-lg shrink-0`}>
            <span className="text-base sm:text-lg font-bold">{service.category.charAt(0).toUpperCase()}</span>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-white text-sm sm:text-base truncate group-hover:text-indigo-400 transition-colors">
              {service.name}
            </h3>
            <div className="flex items-center gap-2 text-xs sm:text-sm">
              <span className="text-green-400 font-medium">{formatPrice()}</span>
              <span className="text-white/30">•</span>
              <span className="text-white/50">{service.distance}m</span>
            </div>
          </div>
          <div className="flex items-center gap-1 text-amber-400">
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="font-medium text-xs sm:text-sm">{service.rating}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={handleClick}
      className="group relative bg-white/[0.03] backdrop-blur-sm border border-white/10 rounded-xl sm:rounded-2xl overflow-hidden hover:bg-white/[0.06] transition-all cursor-pointer hover:shadow-2xl hover:shadow-indigo-500/10"
    >
      {/* Image Section */}
      <div className="relative h-40 sm:h-48 bg-gradient-to-br from-gray-800 to-gray-900 overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${category?.color || 'from-gray-500 to-gray-600'} opacity-30`}></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl bg-gradient-to-br ${category?.color || 'from-gray-500 to-gray-600'} flex items-center justify-center text-white shadow-2xl`}>
            <span className="text-2xl sm:text-3xl font-bold">{service.name.charAt(0)}</span>
          </div>
        </div>

        {/* Badges */}
        <div className="absolute top-2 sm:top-3 left-2 sm:left-3 flex flex-wrap gap-1.5 sm:gap-2">
          <span className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-gradient-to-r ${category?.color || 'from-gray-500 to-gray-600'} text-white`}>
            {category?.name || service.category}
          </span>
          {service.isVerified && (
            <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-green-500/90 text-white flex items-center gap-0.5 sm:gap-1">
              <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="hidden sm:inline">Verified</span>
            </span>
          )}
        </div>

        {/* Distance Badge */}
        <div className="absolute top-2 sm:top-3 right-2 sm:right-3">
          <span className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-black/50 backdrop-blur-sm text-white">
            {service.distance}m
          </span>
        </div>

        {/* Rating */}
        <div className="absolute bottom-2 sm:bottom-3 right-2 sm:right-3 flex items-center gap-1 bg-black/50 backdrop-blur-sm px-2 sm:px-3 py-1 sm:py-1.5 rounded-full">
          <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span className="font-bold text-white text-xs sm:text-sm">{service.rating}</span>
          <span className="text-white/60 text-[10px] sm:text-xs">({service.reviewCount})</span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-4 sm:p-5">
        <h3 className="text-base sm:text-lg font-bold text-white mb-1.5 sm:mb-2 group-hover:text-indigo-400 transition-colors line-clamp-1">
          {service.name}
        </h3>

        <p className="text-white/50 text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2">
          {service.description}
        </p>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-3 sm:mb-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-[10px] sm:text-xs text-white/40">Price</p>
              <p className="text-xs sm:text-sm font-semibold text-green-400 line-clamp-1">{formatPrice()}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
            </div>
            <div>
              <p className="text-[10px] sm:text-xs text-white/40">Distance</p>
              <p className="text-xs sm:text-sm font-semibold text-blue-400">{service.distance}m</p>
            </div>
          </div>
        </div>

        {/* Facilities Preview */}
        {service.facilities && service.facilities.length > 0 && (
          <div className="flex flex-wrap gap-1 sm:gap-1.5 mb-3 sm:mb-4">
            {service.facilities.slice(0, 3).map((facility) => (
              <span
                key={facility}
                className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-white/5 rounded-md text-[10px] sm:text-xs text-white/60 capitalize"
              >
                {facility.replace('_', ' ')}
              </span>
            ))}
            {service.facilities.length > 3 && (
              <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-white/5 rounded-md text-[10px] sm:text-xs text-white/60">
                +{service.facilities.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Address */}
        <div className="flex items-start gap-1.5 sm:gap-2 text-white/40 text-xs sm:text-sm">
          <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="line-clamp-1">{service.address}</span>
        </div>

        {/* Action Button - Hidden on mobile, use tap instead */}
        <button className="hidden sm:block mt-4 w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
          View Details
        </button>
      </div>
    </div>
  );
}

export default ServiceCard;
