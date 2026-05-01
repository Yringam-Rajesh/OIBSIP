const Inventory = require("../models/Inventory");

// Get Inventory
exports.getInventory = async (req, res) => {
  try {
    const items = await Inventory.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update Inventory
exports.updateInventory = async (req, res) => {
  try {
    const { name, quantity } = req.body;

    const item = await Inventory.findOneAndUpdate(
      { name },
      { quantity },
      { new: true, upsert: true }
    );

    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};