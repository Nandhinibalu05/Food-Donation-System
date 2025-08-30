const mongoose = require('mongoose');
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors()); // Allow frontend to access backend
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://localhost:27017/fooddonation")
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error("MongoDB connection error:", err));

const foodSchema = new mongoose.Schema({
    donor: { type: String, required: true },
    food: { type: String, required: true },
    quantity: { type: Number, required: true },
    location: { type: String, required: true }
});

const FoodDonation = mongoose.model("FoodDonation", foodSchema);

// Save donation
app.post('/save', async (req, res) => {
    try {
        const { donor, food, quantity, location } = req.body;
        const donation = new FoodDonation({ donor, food, quantity, location });
        await donation.save();
        res.status(201).json({ message: "Donation saved successfully!" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Get donation by donor name
app.get("/show", async (req, res) => {
    try {
        const donor = req.query.donor;
        const donation = await FoodDonation.findOne({ donor });
        if (!donation) return res.status(404).json({ message: "Donation not found" });
        res.json(donation);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get all donations
app.get("/showall", async (req, res) => {
    try {
        const donations = await FoodDonation.find();
        res.status(200).json(donations);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update donation
app.post("/update", async (req, res) => {
    try {
        const { donor, food, quantity, location } = req.body;
        const updated = await FoodDonation.findOneAndUpdate(
            { donor },
            { food, quantity, location },
            { new: true }
        );
        if (!updated) return res.status(404).json({ message: "Donation not found" });
        res.json({ message: "Donation updated!", data: updated });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete donation
app.post("/delete", async (req, res) => {
    try {
        const deleted = await FoodDonation.findOneAndDelete({ donor: req.body.donor });
        if (!deleted) return res.status(404).json({ message: "Donation not found" });
        res.json({ message: "Donation deleted!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(8080, () => console.log("Server is running on port 8080"));
