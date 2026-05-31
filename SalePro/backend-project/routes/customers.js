const express = require("express");
const Customer = require("../models/Customer");
const auth = require("../middleware/auth");

const router = express.Router();
router.use(auth);

// INSERT
router.post("/", async (req, res) => {
  try {
    const customer = await Customer.create(req.body);
    res.status(201).json(customer);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// LIST (for selecting in Sales form & reports)
router.get("/", async (req, res) => {
  const list = await Customer.find().sort({ createdAt: -1 });
  res.json(list);
});

module.exports = router;
