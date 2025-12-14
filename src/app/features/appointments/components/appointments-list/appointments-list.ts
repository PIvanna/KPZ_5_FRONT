import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AppointmentsService } from '../../services/appointments';
import { Appointment, AppointmentStatus } from '../../interfaces/appointment.interface';
import { Breadcrumbs } from '../../../../shared/components/breadcrumbs/breadcrumbs';

@Component({
  selector: 'app-appointments-list',
  imports: [CommonModule, RouterModule, Breadcrumbs],
  templateUrl: './appointments-list.html',
  styleUrl: './appointments-list.scss',
})
export class AppointmentsList implements OnInit {
  appointments: Appointment[] = [];
  loading = false;
  AppointmentStatus = AppointmentStatus;
  breadcrumbItems = [
    { label: 'Записи на прийом' }
  ];

  constructor(
    private appointmentsService: AppointmentsService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadAppointments();
  }

  loadAppointments(): void {
    this.loading = true;
    this.cdr.detectChanges();
    this.appointmentsService.getAppointments().subscribe({
      next: (appointments) => {
        console.log('Appointments loaded:', appointments);
        this.appointments = appointments;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading appointments:', error);
        this.loading = false;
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

  updateStatus(id: string, status: AppointmentStatus): void {
    this.appointmentsService.updateAppointmentStatus(id, status).subscribe({
      next: () => {
        this.loadAppointments();
      },
      error: (error) => {
        console.error('Error updating appointment status:', error);
        alert('Помилка при оновленні статусу');
      }
    });
  }

  deleteAppointment(id: string): void {
    if (confirm('Ви впевнені, що хочете видалити цей запис?')) {
      this.appointmentsService.deleteAppointment(id).subscribe({
        next: () => {
          this.loadAppointments();
        },
        error: (error) => {
          console.error('Error deleting appointment:', error);
          alert('Помилка при видаленні запису');
        }
      });
    }
  }

  trackByAppointmentId(index: number, appointment: Appointment): string {
    return appointment.id;
  }
}
