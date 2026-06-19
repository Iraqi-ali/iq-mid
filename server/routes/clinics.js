const express = require('express');
const router = express.Router();
const { 
  getClinics, 
  getClinic, 
  createClinic, 
  updateClinic, 
  deleteClinic,
  getNearbyClinics
} = require('../controllers/clinicController');
const { protect, authorize } = require('../middleware/auth');

router.route('/')
  .get(getClinics)
  .post(protect, authorize('doctor', 'admin'), createClinic);

router.route('/nearby')
  .get(getNearbyClinics);

router.route('/:id')
  .get(getClinic)
  .put(protect, authorize('doctor', 'admin'), updateClinic)
  .delete(protect, authorize('doctor', 'admin'), deleteClinic);

module.exports = router;
