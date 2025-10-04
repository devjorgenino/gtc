import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoadingController, AlertController } from '@ionic/angular';
import { ERROR_FORM } from '../../services/global-constats';
import { RegisterResponse, AuthService } from '../../services/auth.service';
import { CommonService } from '../../services/common.service';
import { StorageService } from '../../services/storage.service';
import { NotificationService } from '../../services/notification.service';
import { MustMatch } from '../../validators/must-match.valitador';
import { User } from '../../interfaces/user';


@Component( {
  selector: 'app-preregister',
  templateUrl: './preregister.page.html',
  styleUrls: [ './preregister.page.scss' ],
} )
export class PreregisterPage implements OnInit {

  registerForm: FormGroup;
  validationFormCode: FormGroup;
  submitted: boolean;
  errorsForm = ERROR_FORM;

  progress = {
    type: 'determinate',
    value: 0
  };
  isLoading = false;
  isReadyToSend = false;
  isReadyToSend2 = false;
  confirmPhone = false;
  codeConfirm = '';
  userID = '';
  user: User = {};
  loading: any;
  registerResponse: RegisterResponse;

  constructor(
    private router: Router,
    public fb: FormBuilder,
    private auth: AuthService,
    private common: CommonService,
    private storage: StorageService,
    public notificacion: NotificationService,
    private alertController: AlertController,
  ) {
    this.createForm();
  }

  get f() { return this.registerForm.controls; }
  get g() { return this.validationFormCode.controls; }

  ngOnInit() {
  }

  async onSubmit() {
    // this.submitted = true;
    this.confirmPhone = true;
    /*  if ( this.registerForm.valid ) {
       const tokenFireBase: TokenFirebase = await this.storage.get( FIREBASE_TOKEN ) as TokenFirebase;
       const token = tokenFireBase ? tokenFireBase : 'web';
       this.registerForm.controls.appToken.patchValue( token );
       const loading = await this.common.presentLoading();
       loading.present();
       this.auth.register( this.registerForm.value ).subscribe( async ( response ) => {
         this.registerResponse = { ...response };
         this.submitted = false;
         loading.dismiss();
         let message = '';
 
         if ( response.status === '-1' ) {
           message = response.mensaje;
         }
 
         if ( response.status === '0' ) {
           this.confirmPhone = true;
           message = 'Se le ha enviado un mensaje a su telefono';
         }
 
         if ( response.status === '1' ) {
           message = response.mensaje;
         }
         await this.common.presentToast( { message } );
       } );
 
     } */
  }

  async confirmCode() {
    this.submitted = true;
    this.router.navigate( [ '/register' ] );

    /* if ( this.validationFormCode.valid ) {
      this.validationFormCode.controls.userID.patchValue( this.registerResponse.userID );
      this.validationFormCode.controls.tipo.patchValue( this.registerResponse.authCode );
      const loading = await this.common.presentLoading();
      loading.present();

      this.auth.validateDeviceCode( this.validationFormCode.value ).subscribe( async ( response ) => {
        loading.dismiss();
        if ( response.status === '1' ) {
          await this.common.presentToast( { message: 'El código suministrado es incorrecto' } );
          return;
        }
        await this.storage.store( USER_ID, response.userID );
        this.router.navigate( [ '/signup' ] );
      } );
    } */
  }

  resendCode(): void {

  }

  private createForm(): void {
    this.registerForm = this.fb.group(
      {
        userName: [ '', [ Validators.required, Validators.minLength( 4 ) ] ],
        celular: [ '', [ Validators.required ] ],
        email: [ '', [ Validators.required, Validators.email ] ],
        appToken: [ '' ],
        password: [ '', [ Validators.required, Validators.minLength( 4 ) ] ],
        passwordConfirmation: [ '', [ Validators.required, Validators.min( 4 ) ] ],
      }, {
      validator: MustMatch( 'password', 'passwordConfirmation' ),
    } );

    this.validationFormCode = this.fb.group( {
      authCode: [ '', [ Validators.required ] ],
      userID: [ '' ],
      tipo: [ '' ],
    } );
  }

  async presentAlert() {
    const alert = await this.alertController.create( {
      cssClass: 'my-custom-class',
      header: '¡Un poco mas!',
      message: 'Ya estas a pocos pasos de completar tu registro.',
    } );

    await alert.present();
  }

}
