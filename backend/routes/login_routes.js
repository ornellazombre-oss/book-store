
import { register,login } from "../controllers/user_controller.js";
import express from "express";

const router = express.Router();

// Route pour l'inscription d'un utilisateur
 router.post("/register", register);
 router.post("/login", login);


export default router;