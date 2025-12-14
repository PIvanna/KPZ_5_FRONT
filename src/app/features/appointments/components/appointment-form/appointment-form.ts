import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AppointmentsService } from '../../services/appointments';
import { DoctorsService } from '../../../doctors/services/doctors';
import { AppointmentCreate } from '../../interfaces/appointment.interface';
import { Doctor } from '../../../doctors/interfaces/doctor.interface';
import { Breadcrumbs } from '../../../../shared/components/breadcrumbs/breadcrumbs';

@Component({
  selector: 'app-appointment-form',
  imports: [CommonModule, FormsModule, Breadcrumbs],
  templateUrl: './appointment-form.html',
  styleUrl: './appointment-form.scss',
})
export class AppointmentForm implements OnInit {
  appointment: AppointmentCreate = {
    DoctorId: '',
    AppointmentTime: ''
  };
  doctors: Doctor[] = [];
  loading = false;
  selectedDoctorId: string = '';
  breadcrumbItems = [
    { label: 'Записи на прийом', route: '/appointments' },
    { label: 'Створити запис' }
  ];

  constructor(
    private appointmentsService: AppointmentsService,
    private doctorsService: DoctorsService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadDoctors();
    
    this.route.queryParams.subscribe(params => {
      if (params['doctorId']) {
        this.selectedDoctorId = params['doctorId'];
        this.appointment.DoctorId = params['doctorId'];
      }
    });
  }

  loadDoctors(): void {
    this.loading = true;
    this.cdr.detectChanges();
    console.log('Loading doctors for appointment form...');
    this.doctorsService.getDoctors().subscribe({
      next: (doctors) => {
        console.log('Doctors loaded for appointment form:', doctors);
        this.doctors = doctors;
        this.loading = false;
        this.cdr.detectChanges();
        console.log('Loading set to false, doctors count:', this.doctors.length);
      },
      error: (error) => {
        console.error('Error loading doctors:', error);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onSubmit(): void {
    if (!this.appointment.DoctorId || !this.appointment.AppointmentTime) {
      alert('Будь ласка, заповніть всі обов\'язкові поля');
      return;
    }

    // Конвертуємо локальну дату в ISO формат для API
    const appointmentToSend: AppointmentCreate = {
      DoctorId: this.appointment.DoctorId,
      AppointmentTime: new Date(this.appointment.AppointmentTime).toISOString()
    };

    this.loading = true;
    this.cdr.detectChanges();
    this.appointmentsService.createAppointment(appointmentToSend).subscribe({
      next: () => {
        this.router.navigate(['/appointments']);
      },
      error: (error) => {
        console.error('Error creating appointment:', error);
        alert('Помилка при створенні запису');
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/appointments']);
  }

  onDoctorChange(): void {
    this.appointment.DoctorId = this.selectedDoctorId;
  }
}
