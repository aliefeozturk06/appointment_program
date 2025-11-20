export interface Doctor {
  id: number;
  name: string;
  surname: string;
  schedule: {
    Mon: "full" | "empty";
    Tue: "full" | "empty";
    Wed: "full" | "empty";
    Thu: "full" | "empty";
    Fri: "full" | "empty";
  };
}
