const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'الرجاء إدخال المستخدم'],
  },
  clinic: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Clinic',
  },
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor',
  },
  appointment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Appointment',
    required: [true, 'الرجاء إدخال الحجز'],
  },
  rating: {
    type: Number,
    required: [true, 'الرجاء إدخال التقييم'],
    min: 1,
    max: 5,
  },
  title: {
    type: String,
    trim: true,
  },
  comment: {
    type: String,
    required: [true, 'الرجاء إدخال التعليق'],
    trim: true,
  },
  isVerifiedVisit: {
    type: Boolean,
    default: false,
  },
  helpfulCount: {
    type: Number,
    default: 0,
  },
  images: [{
    type: String,
  }],
  response: {
    text: String,
    date: Date,
  },
}, {
  timestamps: true,
});

// Prevent duplicate reviews for the same appointment
ReviewSchema.index({ appointment: 1 }, { unique: true });
ReviewSchema.index({ clinic: 1, rating: 1 });
ReviewSchema.index({ doctor: 1, rating: 1 });

module.exports = mongoose.model('Review', ReviewSchema);
