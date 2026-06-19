const mongoose = require('mongoose');

const PrescriptionSchema = new mongoose.Schema({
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
  appointment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Appointment',
  },
  medications: [{
    name: {
      type: String,
      required: true,
    },
    dosage: String,
    frequency: String,
    duration: String,
    instructions: String,
    quantity: Number,
    refills: {
      allowed: {
        type: Boolean,
        default: false,
      },
      remaining: {
        type: Number,
        default: 0,
      },
    },
  }],
  tests: [{
    name: String,
    notes: String,
    priority: {
      type: String,
      enum: ['routine', 'urgent', 'stat'],
      default: 'routine',
    },
  }],
  diagnosis: String,
  notes: String,
  attachments: [{
    url: String,
    type: String,
    name: String,
  }],
  status: {
    type: String,
    enum: ['draft', 'active', 'completed', 'cancelled'],
    default: 'active',
  },
  pharmacyOrders: [{
    pharmacy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Pharmacy',
    },
    status: {
      type: String,
      enum: ['pending', 'processing', 'ready', 'delivered', 'cancelled'],
      default: 'pending',
    },
    orderDate: Date,
    deliveryAddress: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
      coordinates: {
        latitude: Number,
        longitude: Number,
      },
    },
    totalAmount: Number,
    paymentStatus: {
      type: String,
      enum: ['unpaid', 'paid', 'refunded'],
      default: 'unpaid',
    },
  }],
}, {
  timestamps: true,
});

PrescriptionSchema.index({ patient: 1, createdAt: -1 });
PrescriptionSchema.index({ doctor: 1, createdAt: -1 });

module.exports = mongoose.model('Prescription', PrescriptionSchema);
