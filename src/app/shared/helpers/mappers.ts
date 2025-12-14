import { Doctor } from '../../features/doctors/interfaces/doctor.interface';
import { Appointment } from '../../features/appointments/interfaces/appointment.interface';

// API повертає дані в camelCase форматі
export function mapDoctorApiToDoctor(apiDoctor: any): Doctor {
  if (!apiDoctor) {
    console.error('mapDoctorApiToDoctor: apiDoctor is null or undefined');
    throw new Error('Doctor data is missing');
  }
  
  // API повертає camelCase, тому просто копіюємо дані
  const mapped: Doctor = {
    id: String(apiDoctor.id || apiDoctor.Id || ''),
    fullName: String(apiDoctor.fullName || apiDoctor.FullName || ''),
    specialization: String(apiDoctor.specialization || apiDoctor.Specialization || ''),
    rating: Number(apiDoctor.rating !== undefined ? apiDoctor.rating : (apiDoctor.Rating !== undefined ? apiDoctor.Rating : 0)),
    consultationFee: Number(apiDoctor.consultationFee !== undefined ? apiDoctor.consultationFee : (apiDoctor.ConsultationFee !== undefined ? apiDoctor.ConsultationFee : 0)),
    photoUrl: apiDoctor.photoUrl || apiDoctor.PhotoUrl || undefined,
    email: apiDoctor.email || apiDoctor.Email || undefined
  };
  
  return mapped;
}

export function mapAppointmentApiToAppointment(apiAppointment: any): Appointment {
  if (!apiAppointment) {
    console.error('mapAppointmentApiToAppointment: apiAppointment is null or undefined');
    throw new Error('Appointment data is missing');
  }
  
  const mapped: Appointment = {
    id: String(apiAppointment.id || apiAppointment.Id || ''),
    doctorId: String(apiAppointment.doctorId || apiAppointment.DoctorId || ''),
    doctorFullName: String(apiAppointment.doctorFullName || apiAppointment.DoctorFullName || ''),
    appointmentTime: String(apiAppointment.appointmentTime || apiAppointment.AppointmentTime || ''),
    status: apiAppointment.status !== undefined ? apiAppointment.status : (apiAppointment.Status !== undefined ? apiAppointment.Status : 0)
  };
  
  return mapped;
}

