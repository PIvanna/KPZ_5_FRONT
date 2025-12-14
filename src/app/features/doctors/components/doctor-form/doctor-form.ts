import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { DoctorsService } from '../../services/doctors';
import { Doctor, DoctorCreate } from '../../interfaces/doctor.interface';
import { Breadcrumbs } from '../../../../shared/components/breadcrumbs/breadcrumbs';

@Component({
  selector: 'app-doctor-form',
  imports: [CommonModule, FormsModule, Breadcrumbs],
  templateUrl: './doctor-form.html',
  styleUrl: './doctor-form.scss',
})
export class DoctorForm implements OnInit {
  doctor: DoctorCreate = {
    FullName: '',
    Specialization: '',
    Rating: 0,
    ConsultationFee: 0,
    Email: '',
    PhotoUrl: ''
  };
  isEditMode = false;
  doctorId: string | null = null;
  loading = false;
  breadcrumbItems: any[] = [];

  constructor(
    private doctorsService: DoctorsService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.doctorId = params['id'];
        if (params['id'] !== 'new') {
          this.isEditMode = true;
          this.breadcrumbItems = [
            { label: 'Лікарі', route: '/doctors' },
            { label: 'Редагування лікаря' }
          ];
          this.loadDoctor(params['id']);
        } else {
          this.breadcrumbItems = [
            { label: 'Лікарі', route: '/doctors' },
            { label: 'Створення лікаря' }
          ];
        }
      }
    });
  }

  loadDoctor(id: string): void {
    this.loading = true;
    this.cdr.detectChanges();
    console.log('Loading doctor for edit with ID:', id);
    this.doctorsService.getDoctorById(id).subscribe({
      next: (doctor) => {
        console.log('Doctor loaded for edit:', doctor);
        this.doctor = {
          FullName: doctor.fullName,
          Specialization: doctor.specialization,
          Rating: doctor.rating,
          ConsultationFee: doctor.consultationFee,
          Email: doctor.email || '',
          PhotoUrl: doctor.photoUrl || ''
        };
        this.loading = false;
        this.cdr.detectChanges();
        console.log('Loading set to false, doctor form:', this.doctor);
      },
      error: (error) => {
        console.error('Error loading doctor:', error);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onSubmit(): void {
    if (this.isEditMode && this.doctorId) {
      const doctorToUpdate: Doctor = {
        id: this.doctorId,
        fullName: this.doctor.FullName,
        specialization: this.doctor.Specialization,
        rating: this.doctor.Rating,
        consultationFee: this.doctor.ConsultationFee,
        email: this.doctor.Email,
        photoUrl: this.doctor.PhotoUrl
      };
      this.doctorsService.updateDoctor(this.doctorId, doctorToUpdate).subscribe({
        next: () => {
          this.router.navigate(['/doctors']);
        },
        error: (error) => {
          console.error('Error updating doctor:', error);
          alert('Помилка при оновленні лікаря');
        }
      });
    } else {
      this.doctorsService.createDoctor(this.doctor).subscribe({
        next: () => {
          this.router.navigate(['/doctors']);
        },
        error: (error) => {
          console.error('Error creating doctor:', error);
          alert('Помилка при створенні лікаря');
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/doctors']);
  }
}
