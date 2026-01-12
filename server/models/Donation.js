const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema({
  foodType: String,
  quantity: String,
  location: String,
  status: { type: String, default: "pending" },
  donor: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  collectedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null }
});

module.exports = mongoose.model("Donation", donationSchema);
