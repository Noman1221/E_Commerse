import express from 'express';
import { createProduct, deleteProduct, getProductById, updateProduct } from '../controllers/product.controller.js';
const router = express.Router();

router.post("/product", createProduct);
router.get("/product", getProducts);
router.get("/product/:id", getProductById);
router.put("/product/:id", updateProduct);
router.delete("/product/:id", deleteProduct);

export default router;