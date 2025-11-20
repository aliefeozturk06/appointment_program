import { Request, Response } from "express";
import { patients } from "../data/patients";
import { doctors } from "../data/doctors";
import { days } from "../data/days";

export function getAllPatients(_req: Request, res: Response) {
  res.json(patients);
}

export function bookAppointment(req: Request, res: Response) {
  const { patientId, doctorId, day } = req.body;

  const patient = patients.find(p => p.id === patientId);
  const doctor = doctors.find(d => d.id === doctorId);
  const selectedDay = days.find(d => d.name === day);

  if (!patient) {
    return res.status(404).json({ error: "Patient not found" });
  }
  if (!doctor) {
    return res.status(404).json({ error: "Doctor not found" });
  }
  if (!selectedDay) {
    return res.status(404).json({ error: "Invalid day" });
  }
  if (doctor.schedule[day] === "full") {
    return res.status(400).json({ error: "That day is already full for this doctor" });
  }

  doctor.schedule[day] = "full";
  patient.appointments.push({ doctorId, day });

  res.json({ message: "Appointment booked successfully" });
}
