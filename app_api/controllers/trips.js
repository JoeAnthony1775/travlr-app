const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

const tripsList = async (req, res) => {
  const trips = await Trip.find({});
  if (!trips || trips.length === 0) {
    return res.status(404).json({ message: 'No trips found' });
  }
  res.status(200).json(trips);
};

const tripsFindByCode = async (req, res) => {
  const trip = await Trip.findOne({ code: req.params.tripCode });
  if (!trip) {
    return res.status(404).json({ message: 'Trip not found' });
  }
  res.status(200).json(trip);
};

module.exports = {
  tripsList,
  tripsFindByCode
};