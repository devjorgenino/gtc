import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PreregisterPageRoutingModule } from './preregister-routing.module';
import { PreregisterPage } from './preregister.page';
import { ComponentsModule } from '../../components/components.module';


@NgModule( {
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ReactiveFormsModule,
    PreregisterPageRoutingModule,
    ComponentsModule
  ],
  declarations: [ PreregisterPage ]
} )
export class PreregisterPageModule { }
