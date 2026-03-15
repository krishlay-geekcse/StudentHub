import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { FormInput, FormSelect, FormTextarea, FormCheckboxGroup } from '../components/ui/FormComponents';
import { ImageUploader } from '../components/ui/ImageUploader';
import { CategoryIcon } from '../components/ui/CategoryIcon';
import { SERVICE_CATEGORIES, FACILITIES, CITIES, COLLEGES_BY_CITY, DAYS_OF_WEEK } from '../constants/serviceData';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

const initialFormData = {
  name: '',
  category: '',
  description: '',
  city: '',
  collegeNearby: '',
  address: '',
  latitude: '',
  longitude: '',
  priceMin: '',
  priceMax: '',
  monthlyRent: '',
  foodCost: '',
  contactName: '',
  phone: '',
  whatsapp: '',
  email: '',
  facilities: [],
  openTime: '',
  closeTime: '',
  workingDays: [],
};

function AddServicePage() {
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [formData, setFormData] = useState(initialFormData);
  const [images, setImages] = useState([]);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const availableColleges = useMemo(() => {
    return COLLEGES_BY_CITY[formData.city] || [];
  }, [formData.city]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'city') {
      setFormData((prev) => ({ ...prev, [name]: value, collegeNearby: '' }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Required fields
    if (!formData.name.trim()) newErrors.name = 'Business name is required';
    if (!formData.category) newErrors.category = 'Category is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    else if (formData.description.trim().length < 20) newErrors.description = 'Description should be at least 20 characters long';

    if (!formData.city) newErrors.city = 'City is required';
    if (!formData.collegeNearby) newErrors.collegeNearby = 'Nearby college is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.contactName.trim()) newErrors.contactName = 'Contact name is required';

    // Phone validation
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[0-9]{10,12}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Enter a valid phone number (10-12 digits)';
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address';
    }

    // WhatsApp validation (if provided)
    if (formData.whatsapp && !/^[0-9]{10,12}$/.test(formData.whatsapp.replace(/\D/g, ''))) {
      newErrors.whatsapp = 'Enter a valid phone number (10-12 digits)';
    }

    // Price validation
    if (formData.priceMin && formData.priceMax) {
      const minPrice = parseInt(formData.priceMin);
      const maxPrice = parseInt(formData.priceMax);
      if (minPrice >= maxPrice) {
        newErrors.priceMax = 'Maximum price must be greater than minimum price';
      }
    }

    if (formData.monthlyRent && parseInt(formData.monthlyRent) < 0) {
      newErrors.monthlyRent = 'Monthly rent cannot be negative';
    }

    if (formData.foodCost && parseInt(formData.foodCost) < 0) {
      newErrors.foodCost = 'Food cost cannot be negative';
    }

    // Location validation
    if (formData.latitude && (parseFloat(formData.latitude) < -90 || parseFloat(formData.latitude) > 90)) {
      newErrors.latitude = 'Invalid latitude value (-90 to 90)';
    }

    if (formData.longitude && (parseFloat(formData.longitude) < -180 || parseFloat(formData.longitude) > 180)) {
      newErrors.longitude = 'Invalid longitude value (-180 to 180)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Simulate API delay for better UX
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Generate a unique ID for the new service
      const serviceId = `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

      // Get college details for coordinates
      const selectedCollege = availableColleges.find(college => college.id === formData.collegeNearby);

      // Process images (convert to URLs for demo - in real app would upload to server)
      const processedImages = images.map((img, index) => img.preview);

      // Create new service object
      const newService = {
        id: serviceId,
        name: formData.name,
        category: formData.category,
        description: formData.description,
        city: formData.city,
        collegeNearby: formData.collegeNearby,
        address: formData.address,
        latitude: formData.latitude ? parseFloat(formData.latitude) : (selectedCollege?.latitude + (Math.random() - 0.5) * 0.01) || 30.3165,
        longitude: formData.longitude ? parseFloat(formData.longitude) : (selectedCollege?.longitude + (Math.random() - 0.5) * 0.01) || 78.0322,
        distance: Math.floor(Math.random() * 1000) + 100, // Random distance between 100-1100m
        priceRange: (formData.priceMin || formData.priceMax) ? {
          min: formData.priceMin ? parseInt(formData.priceMin) : 0,
          max: formData.priceMax ? parseInt(formData.priceMax) : 0
        } : { min: 0, max: 0 },
        monthlyRent: formData.monthlyRent ? parseInt(formData.monthlyRent) : null,
        foodCost: formData.foodCost ? parseInt(formData.foodCost) : null,
        contactName: formData.contactName,
        phone: formData.phone,
        whatsapp: formData.whatsapp || formData.phone,
        email: formData.email,
        images: processedImages,
        facilities: formData.facilities || [],
        rating: (Math.random() * 2 + 3).toFixed(1), // Random rating between 3.0-5.0
        reviewCount: Math.floor(Math.random() * 50) + 5, // Random review count
        openingHours: {
          open: formData.openTime || '09:00',
          close: formData.closeTime || '21:00',
          days: formData.workingDays.length > 0 ? formData.workingDays : ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']
        },
        isVerified: false, // User-submitted services start unverified
        createdBy: user?.id,
        createdByRole: 'admin',
        createdAt: new Date().toISOString(),
      };

      // Get existing user services from localStorage
      const existingServices = JSON.parse(localStorage.getItem('user_services') || '[]');

      // Add new service to the array
      const updatedServices = [newService, ...existingServices];

      // Save to localStorage
      localStorage.setItem('user_services', JSON.stringify(updatedServices));

      setSubmitStatus('success');
      setFormData(initialFormData);
      setImages([]);

      // Redirect after success message
      setTimeout(() => {
        navigate('/services', {
          state: {
            message: 'Service added successfully! It will be reviewed and published soon.',
            newServiceId: serviceId
          }
        });
      }, 2500);

    } catch (error) {
      console.error('Submit error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const showPricingFields = ['pg', 'hostel', 'mess'].includes(formData.category);

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: 'var(--color-bg-primary)' }}>
        <div className="max-w-lg w-full rounded-2xl border p-6 text-center" style={{ backgroundColor: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--color-text-primary)' }}>Admin Access Required</h1>
          <p className="mt-2" style={{ color: 'var(--color-text-secondary)' }}>
            Students cannot add listings. Please login as admin to create or manage listings.
          </p>
          <button
            type="button"
            onClick={() => navigate('/admin/login')}
            className="mt-5 px-6 py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-indigo-600 to-purple-600"
          >
            Go to Admin Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: isDark ? '#0a0a0f' : 'var(--color-bg-primary)' }}
    >
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className={`absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl ${isDark ? 'bg-indigo-600/10' : 'bg-blue-500/10'}`}></div>
        <div className={`absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl ${isDark ? 'bg-purple-600/10' : 'bg-cyan-500/10'}`}></div>
      </div>

      {/* Header */}
      <header
        className={`sticky top-0 z-50 backdrop-blur-xl border-b ${isDark ? 'bg-[#0a0a0f]/80 border-white/5' : 'bg-white/90 border-slate-200/80'}`}
        style={{ boxShadow: isDark ? 'none' : '0 8px 24px rgba(15, 23, 42, 0.06)' }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate(-1)}
                className={`p-2.5 rounded-xl transition-colors border ${isDark ? 'hover:bg-white/5 border-white/10' : 'hover:bg-slate-100 border-slate-200'}`}
              >
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div>
                <h1 className="text-lg font-bold text-white">Add Your Service</h1>
                <p className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>Register your business on StudentHub</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>Draft</span>
            </div>
          </div>
        </div>
      </header>

      <form onSubmit={handleSubmit} className="relative max-w-4xl mx-auto px-4 sm:px-6 py-8 pb-24">
        {/* Success/Error Messages */}
        {submitStatus === 'success' && (
          <div className="mb-8 p-5 bg-green-500/10 border border-green-500/20 rounded-2xl flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center shrink-0">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <p className="text-green-400 font-semibold">Service submitted successfully!</p>
              <p className="text-green-400/60 text-sm">Redirecting to services page...</p>
            </div>
          </div>
        )}

        {submitStatus === 'error' && (
          <div className="mb-8 p-5 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center shrink-0">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <div>
              <p className="text-red-400 font-semibold">Failed to submit service</p>
              <p className="text-red-400/60 text-sm">Please try again or contact support</p>
            </div>
          </div>
        )}

        {/* Category Selection */}
        <section className="mb-8 sm:mb-10">
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <div className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 text-white text-xs sm:text-sm font-bold">1</div>
            <h2 className="text-lg sm:text-xl font-bold text-white">Select Category</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3">
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleChange({ target: { name: 'category', value: cat.id } })}
                className={`relative p-3 sm:p-4 rounded-xl sm:rounded-2xl border transition-all text-left group ${
                  formData.category === cat.id
                    ? 'bg-indigo-500/20 border-indigo-500/50'
                    : 'bg-white/[0.02] border-white/10 hover:bg-white/[0.05] hover:border-white/20'
                }`}
              >
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-white mb-2 sm:mb-3 shadow-lg`}>
                  <CategoryIcon category={cat.id} className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <p className="text-xs sm:text-sm font-semibold text-white truncate">{cat.name}</p>
                {formData.category === cat.id && (
                  <div className="absolute top-2 right-2 sm:top-3 sm:right-3 w-4 h-4 sm:w-5 sm:h-5 bg-indigo-500 rounded-full flex items-center justify-center">
                    <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </button>
            ))}
          </div>
          {errors.category && <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-red-400">{errors.category}</p>}
        </section>

        {/* Business Information */}
        <section className="mb-6 sm:mb-8">
          <div className="relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl sm:rounded-3xl blur opacity-10"></div>
            <div className="relative bg-white/[0.02] border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg sm:rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-white">Business Information</h2>
                  <p className="text-xs sm:text-sm text-white/40">Tell us about your business</p>
                </div>
              </div>
              <div className="grid gap-4 sm:gap-5">
                <FormInput label="Business Name" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your business name" required error={errors.name} />
                <FormTextarea label="Description" name="description" value={formData.description} onChange={handleChange} placeholder="Describe your services, what makes you unique..." required error={errors.description} rows={4} />
              </div>
            </div>
          </div>
        </section>

        {/* Location Information */}
        <section className="mb-6 sm:mb-8">
          <div className="relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl sm:rounded-3xl blur opacity-10"></div>
            <div className="relative bg-white/[0.02] border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg sm:rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-white">Location Information</h2>
                  <p className="text-xs sm:text-sm text-white/40">Where is your business located?</p>
                </div>
              </div>
              <div className="grid gap-4 sm:gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <FormSelect label="City" name="city" value={formData.city} onChange={handleChange} options={CITIES} placeholder="Select city" required error={errors.city} />
                  <FormSelect label="College Nearby" name="collegeNearby" value={formData.collegeNearby} onChange={handleChange} options={availableColleges} placeholder="Select college" required error={errors.collegeNearby} />
                </div>
                <FormTextarea label="Full Address" name="address" value={formData.address} onChange={handleChange} placeholder="Enter complete address with landmarks" required error={errors.address} rows={2} />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <FormInput label="Latitude" name="latitude" type="number" step="any" value={formData.latitude} onChange={handleChange} placeholder="e.g., 30.3165" />
                  <FormInput label="Longitude" name="longitude" type="number" step="any" value={formData.longitude} onChange={handleChange} placeholder="e.g., 78.0322" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Information */}
        <section className="mb-6 sm:mb-8">
          <div className="relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl sm:rounded-3xl blur opacity-10"></div>
            <div className="relative bg-white/[0.02] border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-white">Pricing Information</h2>
                  <p className="text-xs sm:text-sm text-white/40">Set your pricing details</p>
                </div>
              </div>
              <div className="grid gap-4 sm:gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <FormInput label="Minimum Price" name="priceMin" type="number" value={formData.priceMin} onChange={handleChange} placeholder="e.g., 100" />
                  <FormInput label="Maximum Price" name="priceMax" type="number" value={formData.priceMax} onChange={handleChange} placeholder="e.g., 500" />
                </div>
                {showPricingFields && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    {['pg', 'hostel'].includes(formData.category) && (
                      <FormInput label="Monthly Rent" name="monthlyRent" type="number" value={formData.monthlyRent} onChange={handleChange} placeholder="e.g., 8000" />
                    )}
                    {formData.category === 'mess' && (
                      <FormInput label="Monthly Food Cost" name="foodCost" type="number" value={formData.foodCost} onChange={handleChange} placeholder="e.g., 3500" />
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="mb-6 sm:mb-8">
          <div className="relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl sm:rounded-3xl blur opacity-10"></div>
            <div className="relative bg-white/[0.02] border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg sm:rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-white">Contact Information</h2>
                  <p className="text-xs sm:text-sm text-white/40">How can customers reach you?</p>
                </div>
              </div>
              <div className="grid gap-4 sm:gap-5">
                <FormInput label="Contact Person Name" name="contactName" value={formData.contactName} onChange={handleChange} placeholder="Enter contact person name" required error={errors.contactName} />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <FormInput label="Phone Number" name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="10-digit mobile number" required error={errors.phone} />
                  <FormInput label="WhatsApp Number" name="whatsapp" type="tel" value={formData.whatsapp} onChange={handleChange} placeholder="WhatsApp number (optional)" />
                </div>
                <FormInput label="Email Address" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Enter email address" required error={errors.email} />
              </div>
            </div>
          </div>
        </section>

        {/* Additional Details */}
        <section className="mb-6 sm:mb-8">
          <div className="relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl sm:rounded-3xl blur opacity-10"></div>
            <div className="relative bg-white/[0.02] border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg sm:rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-white">Additional Details</h2>
                  <p className="text-xs sm:text-sm text-white/40">Add more information about your service</p>
                </div>
              </div>
              <div className="grid gap-4 sm:gap-6">
                <ImageUploader images={images} onImagesChange={setImages} maxImages={5} />
                <FormCheckboxGroup label="Facilities & Amenities" name="facilities" options={FACILITIES} selectedValues={formData.facilities} onChange={handleChange} columns={4} />
                <div>
                  <label className="block text-xs sm:text-sm font-semibold mb-3 sm:mb-4" style={{ color: 'var(--color-text-secondary)' }}>Opening Hours</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mb-4 sm:mb-5">
                    <FormInput label="Opening Time" name="openTime" type="time" value={formData.openTime} onChange={handleChange} />
                    <FormInput label="Closing Time" name="closeTime" type="time" value={formData.closeTime} onChange={handleChange} />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-semibold mb-2 sm:mb-3" style={{ color: 'var(--color-text-secondary)' }}>Working Days</label>
                    <div className="flex flex-wrap gap-2 sm:gap-3">
                      {DAYS_OF_WEEK.map((day) => (
                        <button
                          key={day.id}
                          type="button"
                          onClick={() => {
                            const newDays = formData.workingDays.includes(day.id)
                              ? formData.workingDays.filter((d) => d !== day.id)
                              : [...formData.workingDays, day.id];
                            handleChange({ target: { name: 'workingDays', value: newDays } });
                          }}
                          className={`px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg sm:rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                            formData.workingDays.includes(day.id)
                              ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/20'
                              : 'bg-white/5 text-white/50 hover:bg-white/10 border border-white/10'
                          }`}
                        >
                          {day.short}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Submit Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className={`w-full sm:flex-1 py-3.5 sm:py-4 px-6 border rounded-xl sm:rounded-2xl font-semibold transition-all text-sm sm:text-base order-2 sm:order-1 ${isDark ? 'bg-white/5 border-white/10 text-white hover:bg-white/10' : 'bg-slate-100 border-slate-200 text-slate-900 hover:bg-slate-200/80'}`}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="relative w-full sm:flex-1 group order-1 sm:order-2"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-xl sm:rounded-2xl blur opacity-60 group-hover:opacity-100 transition duration-300 group-disabled:opacity-0"></div>
            <div className="relative w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 text-white py-3.5 sm:py-4 px-6 rounded-xl sm:rounded-2xl font-semibold transition-all disabled:from-gray-700 disabled:via-gray-700 disabled:to-gray-700 disabled:cursor-not-allowed flex items-center justify-center gap-2 sm:gap-3 text-sm sm:text-base">
              {isSubmitting ? (
                <>
                  <svg className="animate-spin w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <span>Submit Service</span>
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </>
              )}
            </div>
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddServicePage;
