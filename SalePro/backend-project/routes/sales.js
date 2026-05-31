const express = require("express");
const Sale = require("../models/Sale");
const auth = require("../middleware/auth");

const router = express.Router();
router.use(auth);

// CREATE
router.post("/", async (req, res) => {
  try {
    const sale = await Sale.create(req.body);
    const populated = await sale.populate(["customer", "product"]);
    res.status(201).json(populated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// READ ALL
router.get("/", async (req, res) => {
  const sales = await Sale.find()
    .populate("customer")
    .populate("product")
    .sort({ salesDate: -1 });
  res.json(sales);
});

// READ ONE
router.get("/:id", async (req, res) => {
  try {
    const sale = await Sale.findById(req.params.id)
      .populate("customer")
      .populate("product");
    if (!sale) return res.status(404).json({ message: "Not found" });
    res.json(sale);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// UPDATE
router.put("/:id", async (req, res) => {
  try {
    const sale = await Sale.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
      .populate("customer")
      .populate("product");
    if (!sale) return res.status(404).json({ message: "Not found" });
    res.json(sale);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const sale = await Sale.findByIdAndDelete(req.params.id);
    if (!sale) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Sale deleted" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// REPORTS: daily / weekly / monthly
router.get("/reports/:period", async (req, res) => {
  const { period } = req.params;
  const now = new Date();
  let start = new Date();
  if (period === "daily") start.setHours(0, 0, 0, 0);
  else if (period === "weekly") {
    start.setDate(now.getDate() - 7);
  } else if (period === "monthly") {
    start.setMonth(now.getMonth() - 1);
  } else {
    return res.status(400).json({ message: "Invalid period" });
  }
  const sales = await Sale.find({ salesDate: { $gte: start, $lte: now } })
    .populate("customer")
    .populate("product")
    .sort({ salesDate: -1 });
  const total = sales.reduce((s, x) => s + x.totalAmountPaid, 0);
  res.json({ period, from: start, to: now, count: sales.length, total, sales });
});

module.exports = router;
