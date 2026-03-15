import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Business name is required'],
    trim: true,
    maxlength: [100, 'Business name cannot exceed 100 characters'],
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: [
      'pg',
      'hostel',
      'mess',
      'restaurant',
      'laundry',
      'medical',
      'stationery',
      'cafe',
      'grocery',
    ],
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: [1000, 'Description cannot exceed 1000 characters'],
  },
  city: {
    type: String,
    required: [true, 'City is required'],
    trim: true,
  },
  collegeNearby: {
    type: String,
    required: [true, 'Nearby college is required'],
    trim: true,
  },
  address: {
    type: String,
    required: [true, 'Address is required'],
    trim: true,
  },
  location: {
    latitude: {
      type: Number,
      min: -90,
      max: 90,
    },
    longitude: {
      type: Number,
      min: -180,
      max: 180,
    },
  },
  priceRange: {
    min: {
      type: Number,
      min: 0,
    },
    max: {
      type: Number,
      min: 0,
    },
  },
  monthlyRent: {
    type: Number,
    min: 0,
  },
  foodCost: {
    type: Number,
    min: 0,
  },
  contactName: {
    type: String,
    required: [true, 'Contact name is required'],
    trim: true,
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    match: [/^[0-9]{10}$/, 'Please enter a valid 10-digit phone number'],
  },
  whatsapp: {
    type: String,
    match: [/^[0-9]{10}$/, 'Please enter a valid 10-digit WhatsApp number'],
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address'],
    lowercase: true,
  },
  images: [{
    type: String,
  }],
  facilities: [{
    type: String,
    enum: [
      'wifi',
      'parking',
      'ac',
      'laundry',
      'food',
      'gym',
      'security',
      'cctv',
      'power_backup',
      'water_supply',
      'attached_bathroom',
      'tv',
      'refrigerator',
      'washing_machine',
      'geyser',
      'furniture',
      'balcony',
      'lift',
      'home_delivery',
      'takeaway',
      'dine_in',
      'card_payment',
      'upi',
    ],
  }],
  openingHours: {
    open: {
      type: String,
    },
    close: {
      type: String,
    },
    days: [{
      type: String,
      enum: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
    }],
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
  },
  reviewCount: {
    type: Number,
    default: 0,
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

// Index for searching
serviceSchema.index({ name: 'text', description: 'text' });
serviceSchema.index({ category: 1, city: 1 });
serviceSchema.index({ collegeNearby: 1 });

const Service = mongoose.model('Service', serviceSchema);

export default Service;
