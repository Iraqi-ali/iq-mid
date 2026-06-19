const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'الرجاء إدخال المريض'],
  },
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor',
    required: [true, 'الرجاء إدخال الطبيب'],
  },
  clinic: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Clinic',
    required: [true, 'الرجاء إدخال العيادة'],
  },
  date: {
    type: Date,
    required: [true, 'الرجاء إدخال التاريخ'],
  },
  timeSlot: {
    type: String,
    required: [true, 'الرجاء إدخال الوقت'],
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed', 'no-show'],
    default: 'pending',
  },
  type: {
    type: String,
    enum: ['consultation', 'follow-up', 'emergency', 'procedure'],
    default: 'consultation',
  },
  reason: {
    type: String,
    required: [true, 'الرجاء إدخال سبب الحجز'],
  },
  notes: String,
  prescription: {
    medications: [{
      name: String,
      dosage: String,
      frequency: String,
      duration: String,
      instructions: String,
    }],
    tests: [String],
    notes: String,
  },
  paymentStatus: {
    type: String,
    enum: ['unpaid', 'paid', 'refunded'],
    default: 'unpaid',
  },
  paymentMethod: {
    type: String,
    enum: ['cash', 'card', 'insurance', 'online'],
  },
  amount: {
    type: Number,
    default: 0,
  },
  reminderSent: {
    type: Boolean,
    default: false,
  },
  cancellationReason: String,
}, {
  timestamps: true,
});

// Index for efficient queries
AppointmentSchema.index({ patient: 1, date: -1 });
AppointmentSchema.index({ doctor: 1, date: -1 });
AppointmentSchema.index({ clinic: 1, date: -1 });
AppointmentSchema.index({ status: 1, date: 1 });

module.exports = mongoose.model('Appointment', AppointmentSchema);
