/**
 * Service Controller
 * Handles service CRUD operations
 */

const Service = require('../models/Service');
const Provider = require('../models/Provider');

/**
 * Create Service
 */
const createService = async (req, res) => {
  try {
    const { name, description, category, basePrice, duration, image, tags, availability } = req.body;

    const service = await Service.create({
      name,
      description,
      category,
      basePrice,
      dynamicPrice: basePrice,
      duration,
      image,
      tags,
      availability,
      provider: req.userId
    });

    // Add service to provider's services list
    await Provider.findOneAndUpdate(
      { userId: req.userId },
      { $push: { services: service._id } },
      { new: true }
    );

    res.status(201).json({
      status: 'success',
      message: 'Service created successfully',
      data: service
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

/**
 * Get All Services with Filters
 */
const getServices = async (req, res) => {
  try {
    const { category, search, minPrice, maxPrice, rating, page = 1, limit = 10, sortBy = '-createdAt' } = req.query;
    const skip = (page - 1) * limit;

    let query = { isActive: true };

    if (category) query.category = category;
    if (search) {
      query.$text = { $search: search };
    }
    if (minPrice || maxPrice) {
      query.dynamicPrice = {};
      if (minPrice) query.dynamicPrice.$gte = Number(minPrice);
      if (maxPrice) query.dynamicPrice.$lte = Number(maxPrice);
    }
    if (rating) {
      query.rating = { $gte: Number(rating) };
    }

    const services = await Service.find(query)
      .populate('provider', 'firstName lastName avatar rating')
      .skip(skip)
      .limit(Number(limit))
      .sort(sortBy);

    const total = await Service.countDocuments(query);

    res.status(200).json({
      status: 'success',
      data: services,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

/**
 * Get Service by ID
 */
const getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id)
      .populate('provider', 'firstName lastName avatar rating totalRatings');

    if (!service) {
      return res.status(404).json({
        status: 'error',
        message: 'Service not found'
      });
    }

    res.status(200).json({
      status: 'success',
      data: service
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

/**
 * Update Service
 */
const updateService = async (req, res) => {
  try {
    let service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        status: 'error',
        message: 'Service not found'
      });
    }

    if (service.provider.toString() !== req.userId && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to update this service'
      });
    }

    service = await Service.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      status: 'success',
      message: 'Service updated successfully',
      data: service
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

/**
 * Delete Service
 */
const deleteService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        status: 'error',
        message: 'Service not found'
      });
    }

    if (service.provider.toString() !== req.userId && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Not authorized to delete this service'
      });
    }

    await Service.findByIdAndDelete(req.params.id);

    // Remove from provider's services
    await Provider.findOneAndUpdate(
      { userId: req.userId },
      { $pull: { services: service._id } }
    );

    res.status(200).json({
      status: 'success',
      message: 'Service deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

/**
 * Get Services by Provider
 */
const getServicesByProvider = async (req, res) => {
  try {
    const { providerId } = req.params;
    const services = await Service.find({ provider: providerId, isActive: true })
      .populate('provider', 'firstName lastName avatar rating');

    res.status(200).json({
      status: 'success',
      data: services
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

/**
 * Search Services Nearby (Location-based)
 */
const searchNearby = async (req, res) => {
  try {
    const { longitude, latitude, category, maxDistance = 5000 } = req.body;

    let query = {
      isActive: true
    };

    if (category) query.category = category;

    const services = await Service.find(query)
      .populate({
        path: 'provider',
        select: 'firstName lastName avatar rating location',
        match: {
          location: {
            $near: {
              $geometry: {
                type: 'Point',
                coordinates: [longitude, latitude]
              },
              $maxDistance: maxDistance
            }
          }
        }
      })
      .limit(20);

    res.status(200).json({
      status: 'success',
      data: services.filter(s => s.provider)
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
};

module.exports = {
  createService,
  getServices,
  getServiceById,
  updateService,
  deleteService,
  getServicesByProvider,
  searchNearby
};
