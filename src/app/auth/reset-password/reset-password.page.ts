import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.page.html',
  styleUrls: ['./reset-password.page.scss'],
})
export class ResetPasswordPage implements OnInit {

  isReadyToSend = false;
  validationUserMessage ={
    email:[
      {type:"required", message:"Por favor introduzca su correo electrónico"},
      {type:"pattern", message:"El correo electrónico ingresado es incorrecto. Inténtelo de nuevo"}
    ],
  }
  validationFormUser: FormGroup;

  constructor(
    public formbuider: FormBuilder,
    private router: Router,
    ) {

  }

  ngOnInit() {
    this.validationFormUser = this.formbuider.group({
      email: new FormControl('', Validators.compose([
        Validators.required,
        Validators.pattern('^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$')
      ]))
    })
    this.validationFormUser.valueChanges.subscribe((v) => {
      this.isReadyToSend = this.validationFormUser.valid;
    })
  }
  async inicio(){
    try{
      if(this.isReadyToSend){
        this.router.navigate(['/change-password']);
      }
    }catch(err){
      console.log(err);
    }
  }

}
