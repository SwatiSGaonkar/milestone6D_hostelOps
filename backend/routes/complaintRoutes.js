const express = require("express");
const Complaint = require("../models/Complaint");

const router = express.Router();


// CREATE COMPLAINT
router.post("/", async (req, res) => {
  try {
    const complaint = new Complaint(req.body);
    await complaint.save();
    res.json({ message: "Complaint Submitted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// GET ALL COMPLAINTS (Optional Filtering)
router.get("/", async (req, res) => {
  try {
    const { status } = req.query;

    let filter = {};
    if (status) {
      filter.status = status;
    }

    const complaints = await Complaint.find(filter);
    res.json(complaints);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// UPDATE STATUS
router.put("/:id", async (req, res) => {
  try {
    const updated = await Complaint.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;