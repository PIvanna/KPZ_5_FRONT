import { Injectable } from '@angular/core';
import { Observable, forkJoin, map } from 'rxjs';
import { DoctorsService } from '../../doctors/services/doctors';
import { AppointmentsService } from '../../appointments/services/appointments';
import { AppointmentStatus } from '../../appointments/interfaces/appointment.interface';

export interface DashboardStats {
  totalDoctors: number;
  totalAppointments: number;
  scheduledAppointments: number;
  completedAppointments: number;
  cancelledAppointments: number;
}

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  constructor(
    private doctorsService: DoctorsService,
    private appointmentsService: AppointmentsService
  ) {}

  getDashboardStats(): Observable<DashboardStats> {
    return forkJoin({
      doctors: this.doctorsService.getDoctors(),
      appointments: this.appointmentsService.getAppointments()
    }).pipe(
      map(({ doctors, appointments }) => ({
        totalDoctors: doctors.length,
        totalAppointments: appointments.length,
        scheduledAppointments: appointments.filter(a => a.status === AppointmentStatus.Scheduled).length,
        completedAppointments: appointments.filter(a => a.status === AppointmentStatus.Completed).length,
        cancelledAppointments: appointments.filter(a => a.status === AppointmentStatus.Cancelled).length
      }))
    );
  }
}
