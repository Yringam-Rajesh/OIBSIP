const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const {
  createOrder,
  getUserOrders,
  getAllOrders,
  updateStatus
} = require("../controllers/orderController");

// User
router.post("/", auth, createOrder);
router.get("/my", auth, getUserOrders);

// Admin
router.get("/all", auth, admin, getAllOrders);
router.put("/:id", auth, admin, updateStatus);

module.exports = router;