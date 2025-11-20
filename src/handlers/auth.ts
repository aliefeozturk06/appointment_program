import { Request, Response } from "express";
import { patients } from "../data/patients";

export function loginPatient(req: Request, res: Response) {
  const { name, surname } = req.body;
  const patient = patients.find(
    p => p.name === name && p.surname === surname
  );
  if (!patient) {
    return res.status(401).json({ error: "Invalid credentials" });
  }
  res.json({ message: "Login successful", patientId: patient.id });
}
