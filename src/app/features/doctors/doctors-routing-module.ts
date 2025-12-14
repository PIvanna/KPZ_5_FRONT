import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DoctorsList } from './components/doctors-list/doctors-list';
import { DoctorForm } from './components/doctor-form/doctor-form';
import { DoctorDetails } from './components/doctor-details/doctor-details';

const routes: Routes = [
  {
    path: '',
    component: DoctorsList
  },
  {
    path: 'new',
    component: DoctorForm
  },
  {
    path: ':id',
    component: DoctorDetails
  },
  {
    path: ':id/edit',
    component: DoctorForm
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DoctorsRoutingModule { }
