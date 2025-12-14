import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DoctorsRoutingModule } from './doctors-routing-module';
import { DoctorsList } from './components/doctors-list/doctors-list';
import { DoctorForm } from './components/doctor-form/doctor-form';
import { DoctorDetails } from './components/doctor-details/doctor-details';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    FormsModule,
    DoctorsRoutingModule,
    DoctorsList,
    DoctorForm,
    DoctorDetails
  ]
})
export class DoctorsModule { }
