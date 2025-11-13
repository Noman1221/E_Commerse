import express from 'express';
import { cartCreate } from '../controllers/cart.controller.js';

const cartRouter = express.Router();
cartRouter.post("/cart/add", cartCreate);
export default cartRouter;