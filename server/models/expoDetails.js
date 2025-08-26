const mongoose = require('mongoose');

const expoDetails= new mongoose.Schema({
    
  expo_title: String,
  expo_date: Date,
  expo_location: String,
  expo_description: String,
  expo_theme: String,
});

module.exports = mongoose.model('ExpoDetails', expoDetails);