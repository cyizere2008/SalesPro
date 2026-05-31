const mongoose = require("mongoose");

const saleSchema = new mongoose.Schema(
  {
    invoiceNumber: { type: String, required: true, unique: true, trim: true },
    salesDate: { type: Date, required: true, default: Date.now },
    paymentMethod: {
      type: String,
      required: true,
      enum: ["Cash", "Mobile Money", "Card", "Bank Transfer"],
    },
    totalAmountPaid: { type: Number, required: true, min: 0 },
    customer: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true },
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    quantity: { type: Number, required: true, min: 1, default: 1 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Sale", saleSchema);
