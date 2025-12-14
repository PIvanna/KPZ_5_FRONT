import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppointmentsList } from './components/appointments-list/appointments-list';
import { AppointmentForm } from './components/appointment-form/appointment-form';
import { AppointmentDetails } from './components/appointment-details/appointment-details';

const routes: Routes = [
  {
    path: '',
    component: AppointmentsList
  },
  {
    path: 'new',
    component: AppointmentForm
  },
  {
    path: ':id',
    component: AppointmentDetails
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AppointmentsRoutingModule { }
