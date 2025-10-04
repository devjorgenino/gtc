import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PreregisterPage } from './preregister.page';


const routes: Routes = [
  {
    path: '',
    component: PreregisterPage
  }
];

@NgModule( {
  imports: [ RouterModule.forChild( routes ) ],
  exports: [ RouterModule ],
} )
export class PreregisterPageRoutingModule { }
