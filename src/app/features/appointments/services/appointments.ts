import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Appointment, AppointmentCreate, AppointmentStatus } from '../interfaces/appointment.interface';
import { environment } from '../../../../environments/environments';
import { mapAppointmentApiToAppointment } from '../../../shared/helpers/mappers';

@Injectable({
  providedIn: 'root',
})
export class AppointmentsService {
  private apiUrl = `${environment.apiUrl}/Appointments`;

  constructor(private http: HttpClient) {}

  getAppointments(): Observable<Appointment[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(appointments => {
        console.log('Raw appointments from API:', appointments);
        if (!Array.isArray(appointments)) {
          console.error('Appointments is not an array:', appointments);
          return [];
        }
        const mapped = appointments.map(mapAppointmentApiToAppointment);
        console.log('Mapped appointments:', mapped);
        return mapped;
      })
    );
  }

  getAppointmentById(id: string): Observable<Appointment> {
    return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(
      map(mapAppointmentApiToAppointment)
    );
  }

  getAppointmentsByDoctor(doctorId: string): Observable<Appointment[]> {
    return this.http.get<any[]>(`${this.apiUrl}/doctor/${doctorId}`).pipe(
      map(appointments => appointments.map(mapAppointmentApiToAppointment))
    );
  }

  createAppointment(appointment: AppointmentCreate): Observable<Appointment> {
    return this.http.post<any>(this.apiUrl, appointment).pipe(
      map(mapAppointmentApiToAppointment)
    );
  }

  updateAppointmentStatus(id: string, status: AppointmentStatus): Observable<void> {
    // API очікує int, тому передаємо числове значення enum
    return this.http.put<void>(`${this.apiUrl}/${id}/status`, Number(status));
  }

  deleteAppointment(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
