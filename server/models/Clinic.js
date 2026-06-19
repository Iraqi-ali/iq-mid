const mongoose = require('mongoose');

const ClinicSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'الرجاء إدخال اسم العيادة'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'الرجاء إدخال وصف للعيادة'],
  },
  type: {
    type: String,
    required: [true, 'الرجاء إدخال نوع العيادة'],
    enum: [
      'أسنان',
      'عيون',
      'جلدية',
      'باطنة',
      'أطفال',
      'أنف وأذن وحنجرة',
      'عظام',
      'قلب',
      'أعصاب',
      'نساء وتوليد',
      'مسالك بولية',
      'غدد صماء',
      'جراحة عامة',
      'طب نفسي',
      'علاج طبيعي',
      'أخرى',
    ],
  },
  address: {
    street: {
      type: String,
      required: [true, 'الرجاء إدخال اسم الشارع'],
    },
    city: {
      type: String,
      required: [true, 'الرجاء إدخال المدينة'],
    },
    state: String,
    zipCode: String,
    country: {
      type: String,
      default: 'السعودية',
    },
    coordinates: {
      latitude: {
        type: Number,
        required: [true, 'الرجاء إدخال خط العرض'],
      },
      longitude: {
        type: Number,
        required: [true, 'الرجاء إدخال خط الطول'],
      },
    },
  },
  phone: {
    type: String,
    required: [true, 'الرجاء إدخال رقم الهاتف'],
    match: [/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/, 'الرجاء إدخال رقم هاتف صحيح'],
  },
  email: {
    type: String,
    required: [true, 'الرجاء إدخال البريد الإلكتروني'],
    lowercase: true,
  },
  website: String,
  images: [{
    url: String,
    caption: String,
  }],
  workingHours: {
    sunday: {
      open: String,
      close: String,
      isClosed: { type: Boolean, default: false },
    },
    monday: {
      open: String,
      close: String,
      isClosed: { type: Boolean, default: false },
    },
    tuesday: {
      open: String,
      close: String,
      isClosed: { type: Boolean, default: false },
    },
    wednesday: {
      open: String,
      close: String,
      isClosed: { type: Boolean, default: false },
    },
    thursday: {
      open: String,
      close: String,
      isClosed: { type: Boolean, default: false },
    },
    friday: {
      open: String,
      close: String,
      isClosed: { type: Boolean, default: true },
    },
    saturday: {
      open: String,
      close: String,
      isClosed: { type: Boolean, default: false },
    },
  },
  services: [{
    name: String,
    price: Number,
    duration: Number, // in minutes
    description: String,
  }],
  doctors: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor',
  }],
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  amenities: [String], // e.g., 'wheelchair accessible', 'parking', 'wifi'
  rating: {
    average: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    count: {
      type: Number,
      default: 0,
    },
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

// Index for geospatial queries
ClinicSchema.index({ 'address.coordinates': '2dsphere' });

// Calculate average rating
ClinicSchema.methods.calculateAverageRating = async function() {
  const Review = mongoose.model('Review');
  const stats = await Review.aggregate([
    { $match: { clinic: this._id } },
    {
      $group: {
        _id: null,
        average: { $avg: '$rating' },
        count: { $sum: 1 },
      },
    },
  ]);

  if (stats.length > 0) {
    this.rating.average = Math.round(stats[0].average * 10) / 10;
    this.rating.count = stats[0].count;
  } else {
    this.rating.average = 0;
    this.rating.count = 0;
  }

  await this.save();
};

module.exports = mongoose.model('Clinic', ClinicSchema);
