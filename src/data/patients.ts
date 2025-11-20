import { Patient } from "../types/patients";

export const patients: Patient[] = Array.from({ length: 15 }, (_, i) => ({
  id: i + 1,
  name: `Hasta${i + 1}`,
  surname: `Soyad${i + 1}`,
  appointments: []
}));
