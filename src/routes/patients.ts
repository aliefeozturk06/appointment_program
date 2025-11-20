import { Router } from "express";
import { getAllPatients, bookAppointment } from "../handlers/patients";

const router = Router();

router.get("/", getAllPatients);
router.post("/book", bookAppointment);

export default router;
