import express from 'express';
import { cartCreate } from '../controllers/cart.controller.js';
import isAuthenticated from '../middleware/isAuthenticated.js';

const cartRouter = express.Router();
cartRouter.post("/cart/add", isAuthenticated, cartCreate);
export default cartRouter;