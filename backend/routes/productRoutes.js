const express = require("express");
const router = express.Router();
const { createProduct, getProducts } = require("../controllers/productController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.get("/", getProducts);
router.post("/", protect, adminOnly, createProduct);

module.exports = router;
