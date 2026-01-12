const mongoose = require("mongoose");

const volunteerSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  city: String,
});

module.exports = mongoose.model("Volunteer", volunteerSchema);
