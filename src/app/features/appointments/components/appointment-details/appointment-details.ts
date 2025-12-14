import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { AppointmentsService } from '../../services/appointments';
import { Appointment, AppointmentStatus } from '../../interfaces/appointment.interface';
import { Breadcrumbs } from '../../../../shared/components/breadcrumbs/breadcrumbs';

@Component({
  selector: 'app-appointment-details',
  imports: [CommonModule, RouterModule, Breadcrumbs],
  templateUrl: './appointment-details.html',
  styleUrl: './appointment-details.scss',
})
export class AppointmentDetails implements OnInit {
  appointment: Appointment | null = null;
  loading = false;
  AppointmentStatus = AppointmentStatus;
  breadcrumbItems: any[] = [];

  constructor(
    private appointmentsService: AppointmentsService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.loadAppointment(params['id']);
      }
    });
  }

  loadAppointment(id: string): void {
    this.loading = true;
    this.cdr.detectChanges();
    console.log('Loading appointment with ID:', id);
    this.appointmentsService.getAppointmentById(id).subscribe({
      next: (appointment) => {
        console.log('Appointment loaded successfully:', appointment);
        this.appointment = appointment;
        this.breadcrumbItems = [
          { label: 'Записи на прийом', route: '/appointments' },
          { label: 'Деталі запису' }
        ];
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading appointment:', error);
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

  updateStatus(status: AppointmentStatus): void {
    if (!this.appointment) return;
    
    this.appointmentsService.updateAppointmentStatus(this.appointment.id, status).subscribe({
      next: () => {
        if (this.appointment) {
          this.appointment.status = status;
          this.cdr.detectChanges();
        }
      },
      error: (error) => {
        console.error('Error updating appointment status:', error);
        alert('Помилка при оновленні статусу');
      }
    });
  }

  deleteAppointment(): void {
    if (!this.appointment) return;
    
    if (confirm('Ви впевнені, що хочете видалити цей запис?')) {
      this.appointmentsService.deleteAppointment(this.appointment.id).subscribe({
        next: () => {
          this.router.navigate(['/appointments']);
        },
        error: (error) => {
          console.error('Error deleting appointment:', error);
          alert('Помилка при видаленні запису');
        }
      });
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
