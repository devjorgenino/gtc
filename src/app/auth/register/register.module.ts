import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RegisterPageRoutingModule } from './register-routing.module';

import { RegisterPage } from './register.page';
import { ComponentsModule } from '../../components/components.module';
import { TruckFormComponent } from '../../components/register/truck-form/truck-form.component';

@NgModule( {
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ReactiveFormsModule,
    RegisterPageRoutingModule,
    ComponentsModule,
  ],
  declarations: [ RegisterPage, TruckFormComponent ],
  schemas: [ CUSTOM_ELEMENTS_SCHEMA ]

} )
export class RegisterPageModule { }
