const express = require('express');
const router = express.Router();

const ctrlTrips = require('../controllers/trips');

router
  .route('/trips')
  .post(ctrlTrips.tripsAddTrip)
  .get(ctrlTrips.tripsList);

router
  .route('/trips/:tripCode')
  .get(ctrlTrips.tripsFindByCode)
  .put(ctrlTrips.tripsUpdateTrip);
  
module.exports = router;