export enum AppointmentStatus {
  Scheduled = 0,
  Completed = 1,
  Cancelled = 2
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorFullName: string;
  appointmentTime: string;
  status: AppointmentStatus;
}

// API response format (PascalCase)
export interface AppointmentApi {
  Id: string;
  DoctorId: string;
  DoctorFullName: string;
  AppointmentTime: string;
  Status: number;
}

export interface AppointmentCreate {
  DoctorId: string;
  AppointmentTime: string;
}

