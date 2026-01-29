import { Router } from "express";
import { signUp, logIn } from "../controllers/auth.controller.js";

const router = Router()

router.post("/account/signup",signUp)
router.post("/account/login",logIn)

export const authRoutes = router