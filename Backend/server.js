require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json());

connectDB();

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/order", require("./routes/orderRoutes"));
app.use("/api/inventory", require("./routes/inventoryRoutes"));
app.use("/api/payment", require("./routes/paymentRoutes"));   

app.listen(process.env.PORT, () =>
  console.log(` Server running on port ${process.env.PORT}`)
);