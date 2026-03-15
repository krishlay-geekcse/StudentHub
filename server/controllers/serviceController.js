import Service from '../models/Service.js';

// Create a new service
export const createService = async (req, res) => {
  try {
    const serviceData = req.body;

    // Handle uploaded images
    if (req.files && req.files.length > 0) {
      serviceData.images = req.files.map(file => `/uploads/${file.filename}`);
    }

    // Parse JSON fields if sent as strings
    if (typeof serviceData.location === 'string') {
      serviceData.location = JSON.parse(serviceData.location);
    }
    if (typeof serviceData.priceRange === 'string') {
      serviceData.priceRange = JSON.parse(serviceData.priceRange);
    }
    if (typeof serviceData.facilities === 'string') {
      serviceData.facilities = JSON.parse(serviceData.facilities);
    }
    if (typeof serviceData.openingHours === 'string') {
      serviceData.openingHours = JSON.parse(serviceData.openingHours);
    }

    const service = new Service(serviceData);
    await service.save();

    res.status(201).json({
      success: true,
      message: 'Your service has been submitted successfully',
      data: service,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: messages,
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// Get all services with optional filters
export const getServices = async (req, res) => {
  try {
    const { city, college, search, page = 1, limit = 10 } = req.query;

    const query = { isActive: true };

    if (city) {
      query.city = { $regex: city, $options: 'i' };
    }

    if (college) {
      query.collegeNearby = { $regex: college, $options: 'i' };
    }

    if (search) {
      query.$text = { $search: search };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const services = await Service.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Service.countDocuments(query);

    res.status(200).json({
      success: true,
      data: services,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// Get services by category
export const getServicesByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const { city, college, page = 1, limit = 10 } = req.query;

    const query = { category, isActive: true };

    if (city) {
      query.city = { $regex: city, $options: 'i' };
    }

    if (college) {
      query.collegeNearby = { $regex: college, $options: 'i' };
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const services = await Service.find(query)
      .sort({ rating: -1, createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Service.countDocuments(query);

    res.status(200).json({
      success: true,
      data: services,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// Get single service by ID
export const getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found',
      });
    }

    res.status(200).json({
      success: true,
      data: service,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// Update service
export const updateService = async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Service updated successfully',
      data: service,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// Delete service
export const deleteService = async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Service deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};
