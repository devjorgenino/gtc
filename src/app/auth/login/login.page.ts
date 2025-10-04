import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';


@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {

  validations_form: FormGroup;
  hide = true;
  validation_messages = {
    'userName': [
      { type: 'required', message: 'Usuario es Requerido.' },
      { type: 'pattern', message: 'Formato no Valido' }
    ],
    'password': [
      { type: 'required', message: 'Contraseña es Requerido.' }
    ],
  };

  constructor(
    public formBuilder: FormBuilder,
    ) {

  }

  ngOnInit() {
   this.validarForm();
  }

  login(usuario:any){
    console.log(usuario);
  }
  
  validarForm(){
    this.validations_form = this.formBuilder.group({
      userName: new FormControl('', Validators.required),
      password: new FormControl('', Validators.required)
    });
  }

}