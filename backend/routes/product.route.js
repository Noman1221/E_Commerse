import express from 'express';
import { createProduct, deleteProduct, getProductById, updateProduct } from '../controllers/product.controller.js';
import authorizeRole from '../middleware/authorizeRole.js';
import isAuthenticated from '../middleware/isAuthenticated.js';
const router = express.Router();

router.post("/product", isAuthenticated, authorizeRole('admin'), createProduct);
router.get("/product", isAuthenticated, getProducts);
router.get("/product/:id", isAuthenticated, getProductById);
router.put("/product/:id", isAuthenticated, authorizeRole('admin'), updateProduct);
router.delete("/product/:id", isAuthenticated, authorizeRole('admin'), deleteProduct);

export default router;