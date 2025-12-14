import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Doctor, DoctorCreate } from '../interfaces/doctor.interface';
import { environment } from '../../../../environments/environments';
import { mapDoctorApiToDoctor } from '../../../shared/helpers/mappers';

@Injectable({
  providedIn: 'root',
})
export class DoctorsService {
  private apiUrl = `${environment.apiUrl}/Doctors`;

  constructor(private http: HttpClient) {}

  getDoctors(): Observable<Doctor[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(doctors => {
        console.log('Raw doctors from API:', doctors);
        if (!Array.isArray(doctors)) {
          console.error('Doctors is not an array:', doctors);
          return [];
        }
        const mapped = doctors.map(mapDoctorApiToDoctor);
        console.log('Mapped doctors:', mapped);
        return mapped;
      })
    );
  }

  getDoctorById(id: string): Observable<Doctor> {
    return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(
      map(mapDoctorApiToDoctor)
    );
  }

  searchDoctors(name?: string, specialization?: string): Observable<Doctor[]> {
    let params = new HttpParams();
    if (name) {
      params = params.set('name', name);
    }
    if (specialization) {
      params = params.set('specialization', specialization);
    }
    console.log('Searching doctors with params:', { name, specialization });
    return this.http.get<any[]>(`${this.apiUrl}/search`, { params }).pipe(
      map(doctors => {
        console.log('Raw doctors from search API:', doctors);
        if (!Array.isArray(doctors)) {
          console.error('Doctors is not an array:', doctors);
          return [];
        }
        const mapped = doctors.map(mapDoctorApiToDoctor);
        console.log('Mapped doctors from search:', mapped);
        return mapped;
      })
    );
  }

  createDoctor(doctor: DoctorCreate): Observable<Doctor> {
    return this.http.post<any>(this.apiUrl, doctor).pipe(
      map(mapDoctorApiToDoctor)
    );
  }

  updateDoctor(id: string, doctor: Doctor): Observable<void> {
    const doctorApi = {
      Id: doctor.id,
      FullName: doctor.fullName,
      Specialization: doctor.specialization,
      Rating: doctor.rating,
      ConsultationFee: doctor.consultationFee,
      PhotoUrl: doctor.photoUrl,
      Email: doctor.email
    };
    return this.http.put<void>(`${this.apiUrl}/${id}`, doctorApi);
  }

  deleteDoctor(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
