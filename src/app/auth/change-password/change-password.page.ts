import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.page.html',
  styleUrls: ['./change-password.page.scss'],
})
export class ChangePasswordPage implements OnInit {

  validationUserMessage ={
    clave:[
      {type:"required", message:"Por favor introduzca su correo electrónico"},
    ],
    passwordNew:[
      {type:"required", message:"¡Por favor, introduzca su contraseña!"},
    ],
    passwordConfirmNew:[
      {type:"required", message:"¡Por favor, introduzca su contraseña!"},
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
      clave: new FormControl('', Validators.compose([
        Validators.required
      ])),
      passwordNew: new FormControl('', Validators.compose([
        Validators.required
      ])),
      passwordConfirmNew: new FormControl('', Validators.compose([
        Validators.required
      ])),
    })
  }
  async inicio(){
    try{
      this.router.navigate(['/login']);
    }catch(err){
      console.log(err);
    }
  }

}
