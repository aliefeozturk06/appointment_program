export interface Patient {
  id: number;
  name: string;
  surname: string;
  appointments: { doctorId: number; day: string }[];
}
