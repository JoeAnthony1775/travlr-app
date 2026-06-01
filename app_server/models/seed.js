const mongoose = require('mongoose');
const trips = require('../../data/trips.json');

require('./db');
require('./travlr');

const Trip = mongoose.model('trips');

const seedDB = async () => {
  try {
    await Trip.collection.drop().catch(() => {
      console.log('Trips collection did not exist yet.');
    });

    await Trip.insertMany(trips);

    console.log('Trips data loaded successfully.');
  } catch (err) {
    console.error(err);
  } finally {
    await mongoose.connection.close();
    console.log('Mongoose disconnected');
  }
};

seedDB();