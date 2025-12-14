import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DoctorsService } from '../../services/doctors';
import { Doctor } from '../../interfaces/doctor.interface';
import { Breadcrumbs } from '../../../../shared/components/breadcrumbs/breadcrumbs';

@Component({
  selector: 'app-doctors-list',
  imports: [CommonModule, RouterModule, FormsModule, Breadcrumbs],
  templateUrl: './doctors-list.html',
  styleUrl: './doctors-list.scss',
})
export class DoctorsList implements OnInit {
  doctors: Doctor[] = [];
  loading = false;
  searchName = '';
  searchSpecialization = '';
  breadcrumbItems = [
    { label: 'Лікарі' }
  ];

  constructor(
    private doctorsService: DoctorsService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadDoctors();
  }

  loadDoctors(): void {
    this.loading = true;
    this.cdr.detectChanges();
    console.log('Loading doctors...');
    this.doctorsService.getDoctors().subscribe({
      next: (doctors) => {
        console.log('Doctors loaded successfully:', doctors);
        console.log('Doctors count:', doctors.length);
        this.doctors = doctors;
        this.loading = false;
        this.cdr.detectChanges();
        console.log('Loading set to false, doctors array:', this.doctors);
        console.log('Loading state:', this.loading);
        console.log('Doctors length:', this.doctors.length);
      },
      error: (error) => {
        console.error('Error loading doctors:', error);
        console.error('Error details:', JSON.stringify(error, null, 2));
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  search(): void {
    this.loading = true;
    this.cdr.detectChanges();
    console.log('Searching doctors:', { name: this.searchName, specialization: this.searchSpecialization });
    this.doctorsService.searchDoctors(
      this.searchName || undefined,
      this.searchSpecialization || undefined
    ).subscribe({
      next: (doctors) => {
        console.log('Search results:', doctors);
        this.doctors = doctors;
        this.loading = false;
        this.cdr.detectChanges();
        console.log('Loading set to false after search, doctors count:', this.doctors.length);
      },
      error: (error) => {
        console.error('Error searching doctors:', error);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  clearSearch(): void {
    this.searchName = '';
    this.searchSpecialization = '';
    this.loadDoctors();
  }

  deleteDoctor(id: string): void {
    if (confirm('Ви впевнені, що хочете видалити цього лікаря?')) {
      this.doctorsService.deleteDoctor(id).subscribe({
        next: () => {
          this.loadDoctors();
        },
        error: (error) => {
          console.error('Error deleting doctor:', error);
          alert('Помилка при видаленні лікаря');
        }
      });
    }
  }

  trackByDoctorId(index: number, doctor: Doctor): string {
    return doctor.id;
  }
}
