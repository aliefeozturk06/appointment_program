import { Doctor } from "../types/doctors";

export const doctors: Doctor[] = [
  { id: 1, name: "Ali", surname: "Yilmaz", schedule: { Mon: "full", Tue: "empty", Wed: "full", Thu: "empty", Fri: "empty" } },
  { id: 2, name: "Ayşe", surname: "Demir", schedule: { Mon: "empty", Tue: "full", Wed: "empty", Thu: "full", Fri: "empty" } },
  { id: 3, name: "Mehmet", surname: "Kaya", schedule: { Mon: "empty", Tue: "full", Wed: "empty", Thu: "empty", Fri: "full" } },
  { id: 4, name: "Fatma", surname: "Çelik", schedule: { Mon: "full", Tue: "empty", Wed: "empty", Thu: "full", Fri: "empty" } },
  { id: 5, name: "Can", surname: "Öztürk", schedule: { Mon: "full", Tue: "full", Wed: "empty", Thu: "empty", Fri: "empty" } },
];
