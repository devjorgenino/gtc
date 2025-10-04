import { Component, Input, OnInit } from '@angular/core';
import { CommonService } from '../../services/common.service';

@Component({
  selector: 'app-titulo-auth',
  templateUrl: './titulo-auth.component.html',
  styleUrls: ['./titulo-auth.component.scss'],
})
export class TituloAuthComponent implements OnInit {

  @Input() tipo:string;


  constructor(public CommonService:CommonService) { }

  ngOnInit() {
    console.log(this.tipo);
  }

  irRegister(){
     this.CommonService.navergar('preregister');
  }
  irLogin(){
    this.CommonService.navergar('login');
  }
  irResetClave(){
    this.CommonService.navergar('reset-password');
  }
}
