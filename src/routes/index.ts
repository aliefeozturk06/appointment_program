import { Router } from "express";
import doctorsRouter from "./doctors";
import patientsRouter from "./patients";
import authRouter from "./auth";

const router = Router();

router.use("/doctors", doctorsRouter);
router.use("/patients", patientsRouter);
router.use("/auth", authRouter);

export default router;
