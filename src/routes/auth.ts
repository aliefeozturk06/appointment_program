import { Router } from "express";
import { loginPatient } from "../handlers/auth";

const router = Router();

router.post("/login", loginPatient);

export default router;
