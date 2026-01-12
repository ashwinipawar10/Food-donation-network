const express = require("express");
const User = require("../models/User");
const Donation = require("../models/Donation");
const Volunteer = require("../models/Volunteer");

const { verifyToken, verifyAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/users", verifyToken, verifyAdmin, async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users); // ✅ Return the fetched users, not req.users
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

router.get("/donations", verifyToken, verifyAdmin, async (req, res) => {
  try {
    const donations = await Donation.find();
    res.json(donations);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch donations" });
  }
});

router.get("/volunteers", verifyToken, verifyAdmin, async (req, res) => {
  try {
    const volunteers = await Volunteer.find();
    res.json(volunteers);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch volunteers" });
  }
});

module.exports = router;
