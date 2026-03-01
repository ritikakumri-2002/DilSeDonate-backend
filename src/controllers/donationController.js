import Donation from "../models/Donation.js";

// Create a new donation
export const createDonation = async (req, res) => {
  try {
    const { ngoId, itemName, quantity } = req.body;
    if (!ngoId || !itemName || !quantity) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const donation = await Donation.create({
      donor: req.user._id, // from authMiddleware
      ngo: ngoId,
      itemName,
      quantity,
    });

    res.status(201).json({ message: "Donation created successfully", donation });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all donations (admin view)
export const getAllDonations = async (req, res) => {
  try {
    const donations = await Donation.find()
      .populate("donor", "name email")
      .populate("ngo", "name category");
    res.status(200).json(donations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
