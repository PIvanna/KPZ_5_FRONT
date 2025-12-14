import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { DoctorsService } from '../../services/doctors';
import { AppointmentsService } from '../../../appointments/services/appointments';
import { Doctor } from '../../interfaces/doctor.interface';
import { Appointment, AppointmentStatus } from '../../../appointments/interfaces/appointment.interface';
import { Breadcrumbs } from '../../../../shared/components/breadcrumbs/breadcrumbs';

@Component({
  selector: 'app-doctor-details',
  imports: [CommonModule, RouterModule, Breadcrumbs],
  templateUrl: './doctor-details.html',
  styleUrl: './doctor-details.scss',
})
export class DoctorDetails implements OnInit {
  doctor: Doctor | null = null;
  appointments: Appointment[] = [];
  loading = false;
  appointmentsLoading = false;
  AppointmentStatus = AppointmentStatus;
  breadcrumbItems: any[] = [];

  constructor(
    private doctorsService: DoctorsService,
    private appointmentsService: AppointmentsService,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.loadDoctor(params['id']);
      }
    });
  }

  loadDoctor(id: string): void {
    this.loading = true;
    this.cdr.detectChanges();
    console.log('Loading doctor with ID:', id);
    this.doctorsService.getDoctorById(id).subscribe({
      next: (doctor) => {
        console.log('Doctor loaded successfully:', doctor);
        this.doctor = doctor;
        this.breadcrumbItems = [
          { label: 'Лікарі', route: '/doctors' },
          { label: doctor.fullName }
        ];
        this.loading = false;
        this.cdr.detectChanges();
        console.log('Loading set to false, doctor:', this.doctor);
        // Завантажуємо записи лікаря після завантаження лікаря
        this.loadAppointments(id);
      },
      error: (error) => {
        console.error('Error loading doctor:', error);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  loadAppointments(doctorId: string): void {
    this.appointmentsLoading = true;
    this.cdr.detectChanges();
    console.log('Loading appointments for doctor ID:', doctorId);
    this.appointmentsService.getAppointmentsByDoctor(doctorId).subscribe({
      next: (appointments) => {
        console.log('Appointments loaded successfully:', appointments);
        this.appointments = appointments;
        this.appointmentsLoading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading appointments:', error);
        this.appointmentsLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  getStatusText(status: AppointmentStatus): string {
    switch (status) {
      case AppointmentStatus.Scheduled:
        return 'Заплановано';
      case AppointmentStatus.Completed:
        return 'Завершено';
      case AppointmentStatus.Cancelled:
        return 'Скасовано';
      default:
        return 'Невідомо';
    }
  }

  getStatusClass(status: AppointmentStatus): string {
    switch (status) {
      case AppointmentStatus.Scheduled:
        return 'status-scheduled';
      case AppointmentStatus.Completed:
        return 'status-completed';
      case AppointmentStatus.Cancelled:
        return 'status-cancelled';
      default:
        return '';
    }
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleString('uk-UA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
