const router = require("express").Router();
const { getInventory, updateInventory } = require("../controllers/inventoryController");

router.get("/", getInventory);
router.post("/", updateInventory);

module.exports = router;