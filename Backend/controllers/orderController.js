const Order = require("../models/Order");
const Inventory = require("../models/Inventory");

// Create Order
exports.createOrder = async (req, res) => {
  try {
    const order = await Order.create({
      ...req.body,
      userId: req.user.id
    });

    const pizza = req.body.pizza;

    // Reduce inventory properly
    for (let key in pizza) {
      if (Array.isArray(pizza[key])) {
        // For veggies array
        for (let item of pizza[key]) {
          await Inventory.updateOne(
            { name: item },
            { $inc: { quantity: -1 } }
          );
        }
      } else {
        await Inventory.updateOne(
          { name: pizza[key] },
          { $inc: { quantity: -1 } }
        );
      }
    }

    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get User Orders
exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Admin Update Status
exports.updateStatus = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Admin - Get All Orders
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};