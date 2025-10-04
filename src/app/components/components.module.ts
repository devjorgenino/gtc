import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LogoComponent } from './logo/logo.component';
import { FooterComponent } from './footer/footer.component';
import { TituloAuthComponent } from './titulo-auth/titulo-auth.component';
import { HeaderComponent } from './header/header.component';



@NgModule({
  declarations: [
    LogoComponent,
    FooterComponent,
    TituloAuthComponent,
    HeaderComponent
  ],
  imports: [
    CommonModule
  ],
  exports:[
    LogoComponent,
    FooterComponent,
    TituloAuthComponent,
    HeaderComponent
  ]
})
export class ComponentsModule { }
