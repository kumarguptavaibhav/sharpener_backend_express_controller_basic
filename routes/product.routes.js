const express = require("express");
const router = express.Router();
const productController = require("../controllers/product.controllers");
router.get("/", productController.getAll);
router.post("/", productController.getOne);
router.get("/:id", productController.create);
module.exports = router;
