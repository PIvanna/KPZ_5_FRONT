import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { AppointmentsRoutingModule } from './appointments-routing-module';
import { AppointmentsList } from './components/appointments-list/appointments-list';
import { AppointmentForm } from './components/appointment-form/appointment-form';
import { AppointmentDetails } from './components/appointment-details/appointment-details';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    FormsModule,
    AppointmentsRoutingModule,
    AppointmentsList,
    AppointmentForm,
    AppointmentDetails
  ]
})
export class AppointmentsModule { }
