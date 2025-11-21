import express from "express";
import { isLogged, login, register } from "../controllers/auth.controller.js";
import isAuthenticate from "../middleware/isAuthenticate.js";

const router = express.Router();

// Auth routes
router.post("/register", register);
router.post("/login", login);
router.get("/isLogged", isAuthenticate, isLogged);

export default router;
