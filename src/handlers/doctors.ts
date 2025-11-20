import { Request, Response } from "express";
import { doctors } from "../data/doctors";

export function getAllDoctors(_req: Request, res: Response) {
  res.json(doctors);
}
