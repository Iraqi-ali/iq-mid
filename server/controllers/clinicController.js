const Clinic = require('../models/Clinic');

// @desc    Get all clinics with filters
// @route   GET /api/clinics
// @access  Public
exports.getClinics = async (req, res, next) => {
  try {
    const { type, city, minRating, maxDistance, lat, lng } = req.query;

    // Build query
    let query = { isActive: true };

    if (type) {
      query.type = type;
    }

    if (city) {
      query['address.city'] = new RegExp(city, 'i');
    }

    if (minRating) {
      query['rating.average'] = { $gte: parseFloat(minRating) };
    }

    // Geospatial query for nearby clinics
    if (lat && lng) {
      query['address.coordinates'] = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)],
          },
          $maxDistance: maxDistance ? parseInt(maxDistance) * 1000 : 50000, // Default 50km
        },
      };
    }

    const clinics = await Clinic.find(query)
      .populate('doctors', 'specialization name photo')
      .sort({ 'rating.average': -1 });

    res.status(200).json({
      success: true,
      count: clinics.length,
      data: clinics,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single clinic
// @route   GET /api/clinics/:id
// @access  Public
exports.getClinic = async (req, res, next) => {
  try {
    const clinic = await Clinic.findById(req.params.id)
      .populate('doctors', 'specialization qualification experience rating')
      .populate('owner', 'firstName lastName email phone');

    if (!clinic) {
      return res.status(404).json({
        success: false,
        message: 'العيادة غير موجودة',
      });
    }

    res.status(200).json({
      success: true,
      data: clinic,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Create new clinic
// @route   POST /api/clinics
// @access  Private (Doctor/Admin)
exports.createClinic = async (req, res, next) => {
  try {
    // Add user id to req.body
    req.body.owner = req.user.id;

    const clinic = await Clinic.create(req.body);

    res.status(201).json({
      success: true,
      data: clinic,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update clinic
// @route   PUT /api/clinics/:id
// @access  Private (Owner/Admin)
exports.updateClinic = async (req, res, next) => {
  try {
    let clinic = await Clinic.findById(req.params.id);

    if (!clinic) {
      return res.status(404).json({
        success: false,
        message: 'العيادة غير موجودة',
      });
    }

    // Make sure user is clinic owner or admin
    if (clinic.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'غير مصرح لك بتحديث هذه العيادة',
      });
    }

    clinic = await Clinic.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: clinic,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete clinic
// @route   DELETE /api/clinics/:id
// @access  Private (Owner/Admin)
exports.deleteClinic = async (req, res, next) => {
  try {
    const clinic = await Clinic.findById(req.params.id);

    if (!clinic) {
      return res.status(404).json({
        success: false,
        message: 'العيادة غير موجودة',
      });
    }

    // Make sure user is clinic owner or admin
    if (clinic.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'غير مصرح لك بحذف هذه العيادة',
      });
    }

    await clinic.deleteOne();

    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get clinics near a location
// @route   GET /api/clinics/nearby
// @access  Public
exports.getNearbyClinics = async (req, res, next) => {
  try {
    const { lat, lng, distance = 50 } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({
        success: false,
        message: 'الرجاء إدخال الإحداثيات (خط العرض وخط الطول)',
      });
    }

    const clinics = await Clinic.find({
      'address.coordinates': {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)],
          },
          $maxDistance: parseInt(distance) * 1000,
        },
      },
      isActive: true,
    })
      .select('name type address phone rating workingHours')
      .limit(20);

    res.status(200).json({
      success: true,
      count: clinics.length,
      data: clinics,
    });
  } catch (err) {
    next(err);
  }
};
