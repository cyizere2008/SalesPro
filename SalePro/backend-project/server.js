require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.get("/", (_req, res) => res.json({ message: "SRMS API running" }));

app.use("/api/auth", require("./routes/auth"));
app.use("/api/customers", require("./routes/customers"));
app.use("/api/products", require("./routes/products"));
app.use("/api/sales", require("./routes/sales"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 SRMS backend on http://localhost:${PORT}`));
