const express = require("express");
const Donation = require("../models/Donation");
const Volunteer = require("../models/Volunteer");
const { verifyToken } = require("../middleware/authMiddleware");

const router = express.Router();

// Get all donations
router.get("/", async (req, res) => {
  try {
    const donations = await Donation.find();
    res.json(donations);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch donations" });
  }
});

// ✅ PUT to mark donation as collected (requires login)
router.put("/:id/collect", verifyToken, async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);
    if (!donation) return res.status(404).json({ error: "Donation not found" });

    donation.status = "collected";
    donation.collectedBy = req.user._id;
    await donation.save();

    res.json({ message: "Donation marked as collected" });
  } catch (err) {
    res.status(500).json({ error: "Failed to update donation" });
  }
});

// ✅ POST donation form
router.post("/", async (req, res) => {
  try {
    const { foodType, quantity, location } = req.body;
    const donation = new Donation({
      foodType,
      quantity,
      location,
      status: "pending",
      donor: null,
    });

    await donation.save();
    res.status(201).json({ message: "Donation submitted successfully" });
  } catch (err) {
    console.error("Donation error:", err);
    res.status(500).json({ error: "Failed to submit donation" });
  }
});

// ✅ POST volunteer form
router.post("/volunteer", async (req, res) => {
  try {
    const { name, email, phone, city } = req.body;

    const volunteer = new Volunteer({ name, email, phone, city });
    await volunteer.save();

    res.status(201).json({ message: "Volunteer form submitted successfully" });
  } catch (err) {
    console.error("Volunteer error:", err);
    res.status(500).json({ error: "Failed to submit volunteer form" });
  }
});

module.exports = router;
