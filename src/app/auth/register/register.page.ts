import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, FormGroup, NgForm, FormControl, } from '@angular/forms';
import { Platform, ToastController, LoadingController, AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';
import { ParamsService, ParamsResponse } from '../../services/params.service';
import { CommonService } from '../../services/common.service';
import { UserService, UserResponse } from '../../services/user.service';
import { StorageService } from '../../services/storage.service';
import { TransferImgFileService } from '../../services/transfer-img-file.service';
import { FIREBASE_TOKEN, USER } from '../../services/global-constats';
import { Media, ParamsDatos, TokenFirebase } from 'src/app/interfaces/models';
import { User } from '../../interfaces/user';

@Component( {
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: [ './register.page.scss' ],
} )
export class RegisterPage implements OnInit {
  isBrowser = true;
  CamionForm: FormGroup;
  RamplaForm: FormGroup;
  EmpresaForm: FormGroup;
  UsuarioForm: FormGroup;
  private loading: any;
  isLoading = false;
  progress = {
    type: 'determinate',
    value: 0
  };
  ciudadesList: [];
  filesCamion: Media[] = [];
  archivosCamion: File[] = [];

  filesRampla: Media[] = [];
  archivosRampla: File[] = [];

  isReadyToCamionSend = false;
  isReadyToRamplaSend = false;
  isReadyToEmpresaSend = false;
  isReadyToUsuarioSend = false;

  brands: ParamsDatos[] = [];
  models: ParamsDatos[] = [];
  types: ParamsDatos[] = [];

  listComunas: ParamsDatos[] = [];
  listCiudades: ParamsDatos[] = [];
  listTipoUsers: ParamsDatos[] = [];
  listTipoAutos = {
    marcas: [],
    modelosCamion: [],
    modelosRampla: [],
    tipos: []
  };

  user: User = {};

  Celular = '';

  constructor(
    private platform: Platform,
    private router: Router,
    private toastCtrl: ToastController,
    private paramsService: ParamsService,
    private formBuilder: FormBuilder,
    private commonService: CommonService,
    private userService: UserService,
    private storage: StorageService,
    private alertCtrl: AlertController,
    private transferImgFile: TransferImgFileService,
    public loadingController: LoadingController
  ) {
    this.isBrowser = ( !this.platform.is( 'android' ) && !this.platform.is( 'ios' ) ) || this.platform.is( 'mobileweb' );
    this.CamionForm = formBuilder.group( {
      patente: [ '', [
        Validators.required,
        Validators.minLength( 6 ),
        Validators.maxLength( 6 ),
        Validators.pattern( '^[A-Za-z0-9]+$' )
      ] ],
      tipoCamion: [ '', [ Validators.required ] ],
      year: [ '2020', [
        Validators.required,
        Validators.pattern( '^[0-9]+$' )
      ] ],
      motor: [ '', [
        Validators.required,
        Validators.minLength( 5 ),
        Validators.maxLength( 100 ),
        Validators.pattern( '^[A-Za-z0-9]+$' )
      ] ],
      chasis: [ '', [
        Validators.required,
        Validators.minLength( 5 ),
        Validators.maxLength( 100 ),
        Validators.pattern( '^[A-Za-z0-9]+$' )
      ] ],
      marca: [ '', [
        Validators.required,
      ] ],
      modelo: [ '', [ Validators.required ] ],
      padron: [ '', [ Validators.required ] ],
      seguro: [ '', [ Validators.required ] ],
      revision: [ '', [ Validators.required ] ],
      fotografiaCamion: [ '', [ Validators.required ] ],
    } );

    this.CamionForm.valueChanges.subscribe( ( v ) => {
      this.isReadyToCamionSend = this.CamionForm.valid;
    } );

    this.RamplaForm = formBuilder.group( {
      patente: [ '', [
        Validators.required,
        Validators.minLength( 6 ),
        Validators.maxLength( 6 ),
        Validators.pattern( '^[A-Za-z0-9]+$' )
      ] ],
      tipoRampla: [ '', [ Validators.required ] ],
      year: [ '2020', [
        Validators.required,
        Validators.pattern( '^[0-9]+$' )
      ] ],
      motor: [ '', [
        Validators.required,
        Validators.minLength( 5 ),
        Validators.maxLength( 100 ),
        Validators.pattern( '^[A-Za-z0-9]+$' )
      ] ],
      chasis: [ '', [
        Validators.required,
        Validators.minLength( 5 ),
        Validators.maxLength( 100 ),
        Validators.pattern( '^[A-Za-z0-9]+$' )
      ] ],
      marca: [ '', [
        Validators.required,
      ] ],
      modelo: [ '', [ Validators.required ] ],
      padron: [ '', [ Validators.required ] ],
      seguro: [ '', [ Validators.required ] ],
      revision: [ '', [ Validators.required ] ],
      fotografiaRampla: [ '', [ Validators.required ] ],
    } );

    this.RamplaForm.valueChanges.subscribe( ( v ) => {
      this.isReadyToRamplaSend = this.RamplaForm.valid;
    } );

    this.EmpresaForm = formBuilder.group( {
      rutEmpresa: [ '', [
        Validators.required,
        Validators.minLength( 9 ),
        Validators.maxLength( 10 )
      ] ],
      razonsocial: [ '', [
        Validators.required,
        Validators.minLength( 10 ),
        Validators.maxLength( 100 )
      ] ],
      direccion: [ '', [
        Validators.required,
        Validators.minLength( 10 ),
        Validators.maxLength( 100 )
      ] ],
      ciudad: [ '', [
        Validators.required
      ] ],
      comuna: [ '', [
        Validators.required
      ] ],
      giro: [ '', [
        Validators.required,
        Validators.minLength( 10 ),
        Validators.maxLength( 100 )
      ] ],
      flotaDesc: [ '', [
        Validators.required,
        Validators.minLength( 10 ),
        Validators.maxLength( 100 )
      ] ],
      flotaCant: [ '', [
        Validators.required,
        Validators.pattern( '^[0-9]+$' )
      ] ],
      email: new FormControl( '', [ Validators.required, Validators.email, Validators.minLength( 4 ), Validators.maxLength( 50 ) ] ),
    } );

    this.EmpresaForm.valueChanges.subscribe( ( v ) => {
      this.isReadyToEmpresaSend = this.EmpresaForm.valid;
    } );

    this.UsuarioForm = formBuilder.group( {
      avatar: [ '', [
        Validators.required,
      ] ],
      rut: [ '', [
        Validators.required,
        Validators.minLength( 9 ),
        Validators.maxLength( 10 )
      ] ],
      nombre: [ '', [
        Validators.required,
        Validators.minLength( 8 ),
        Validators.maxLength( 50 )
      ] ],
      ApPaterno: [ '', [
        Validators.required,
        Validators.minLength( 4 ),
        Validators.maxLength( 50 )
      ] ],
      ApMaterno: [ '', [
        Validators.nullValidator,
        Validators.minLength( 4 ),
        Validators.maxLength( 50 )
      ] ],
      cargo: [ '', [
        Validators.required,
        Validators.minLength( 8 ),
        Validators.maxLength( 50 )
      ] ],
      tipoUsuario: [ '', [
        Validators.required
      ] ],
    } );

    this.UsuarioForm.valueChanges.subscribe( ( v ) => {
      this.isReadyToUsuarioSend = this.UsuarioForm.valid;
    } );

  }

  ngOnInit() {
    this.getComunaList();
    this.getTipoUsersList();
    this.getTipoAutosList();
  }

  async ionViewWillEnter() {
    // const user: User = await this.storage.get( USER ) as User;
    // if ( user ) {
    //   this.router.navigate( [ '/preregistrer' ] );
    // } else {
    //   this.user = user;
    //   this.user.userID = this.user.userID.toString();
    // }
  }

  async guardarDatos() {
    try {
      await this.presentRegister();
    } catch ( err ) {
      console.log( err );
    }
  }

  async tabSiguiente() {
    document.getElementById( 'nav-rampla-tab' ).click();
  }

  async tabSiguiente1() {
    document.getElementById( 'nav-empresa-tab' ).click();
  }

  async tabSiguiente2() {
    document.getElementById( 'nav-contacto-tab' ).click();
  }

  async presentLoading() {
    this.loading = await this.loadingController.create( {
      message: 'Cargando',
      duration: 2000
    } );
    await this.loading.present();
  }

  async presentRegister() {
    if ( this.isReadyToUsuarioSend && this.progress.type !== 'indeterminate' ) {
      this.progress.type = 'indeterminate';
      const tokenFirebase: TokenFirebase = await this.storage.get( FIREBASE_TOKEN ) as TokenFirebase;
      const query = {
        authToken: environment.authToken, /* código autorizado por Bintex jdhHHGDF%$$$@kjdjjd84764738 */
        userID: this.user.userID, /* esencial para poder actualizar los datos */
        userName: this.user.userName, /* */
        password: this.user.password, /* */
        rut: this.UsuarioForm.value.rut, /* debe cumplir con validación mod11 rut chileno, puede no especificarse */
        nombres: this.UsuarioForm.value.nombre, /* */
        apPaterno: this.UsuarioForm.value.ApPaterno, /* */
        perfil: this.UsuarioForm.value.tipoUsuario, /* */
        apMaterno: this.UsuarioForm.value.ApMaterno, /* */
        cargo: this.UsuarioForm.value.cargo, /* */
        email: this.user.email, /* formato esquema email, puede ser blanco */
        celular: this.user.celular, /* formato +56 XXXXXXXXX */
        appToken: tokenFirebase ? tokenFirebase.userId : 'Web', /*token que entrega firebase para enviar mensajería*/
        empresaRut: this.EmpresaForm.value.rutEmpresa, /* debe cumplir con validación mod11 rut chileno */
        empresaRSoc: this.EmpresaForm.value.razonsocial, /* */
        empresaDireccion: this.EmpresaForm.value.direccion, /* */
        empresaCiudad: this.EmpresaForm.value.ciudad, /* seleccionable desde parametro*/
        empresaComuna: this.EmpresaForm.value.comuna, /* seleccionable desde parametro*/
        empresaEmail: this.EmpresaForm.value.email, /* */
        empresaGiro: this.EmpresaForm.value.giro, /* */
        flotaDesc: this.EmpresaForm.value.flotaDesc, /* descripción breve de la flota en general*/
        flotaCant: ( this.EmpresaForm.value.flotaCant ).toString(),
        camionPPV: this.CamionForm.value.patente, /* patente del camion*/
        camionAno: this.CamionForm.value.year, /* año del camion*/
        camionMotor: this.CamionForm.value.motor, /* */
        camionChasis: this.CamionForm.value.chasis, /* */
        camionTipo: this.CamionForm.value.tipoCamion, /* seleccionado desde parámetro*/
        camionMarca: this.CamionForm.value.marca, /* seleccionado desde parametro*/
        camionModelo: this.CamionForm.value.modelo, /* seleccionado desde parámetronull, depende de marca*/
        ramplaPPV: this.RamplaForm.value.patente, /* patente rampla*/
        ramplaAno: this.RamplaForm.value.year, /* año de la rampla o acoplado*/
        ramplaMotor: this.RamplaForm.value.motor, /* */
        ramplaChasis: this.RamplaForm.value.chasis, /* */
        ramplaTipo: this.RamplaForm.value.tipoRampla, /* seleccionado desde parametros*/
        ramplaMarca: this.RamplaForm.value.marca, /* seleccionado desde parametro */
        ramplaModelo: this.RamplaForm.value.modelo, /* seleccionado desde parámetro, depende de marca*/
      };

      const template = `
      <ion-slides id="dataslides" class="slide-present">
        <ion-slide>
          <div>
              <h1><ion-icon id="data" name="tick-pers-outline"></ion-icon></h1>
              <p>¡Registro exitoso!</p>
              <p>Dentro de poco uno de nuestros agentes le contactara.</p>
          </div>
        </ion-slide>
        <ion-slide>
          <div>
              <h1><ion-icon id="data" name="local-gas-station-pers-outline"></ion-icon></h1>
              <p>¿Desea una tarjeta de combustible?</p>
              <ion-toggle id="ion-toggle-gasolina" slot="start" name="cantaloupe" color="medium" checked></ion-toggle>
          </div>
        </ion-slide>
      </ion-slides>
      `;

      const response = await this.saveImage( query );
      if ( response.status === '0' || response.mensaje === 'OK' ) {
        this.progress.type = 'determinate';
        this.UsuarioForm.reset();
        this.CamionForm.reset();
        this.RamplaForm.reset();
        this.EmpresaForm.reset();
        await this.storage.remove( USER );
        this.router.navigate( [ '/login' ] );
        this.presentToast( 'REGISTRO COMPLETO' );
      } else {
        this.progress.type = 'determinate';
        this.presentToast( response.mensaje );
      }

    }
  }

  /**
   * Información de los tipos de autos
   */
  async getTipoAutosList( paramId = '0', tipo = 'FLOTAMARCA', filtro = '' ) {
    const query = {
      authToken: environment.authToken,
      paramId,
      tipo,
      filtro
    };
    const loading = await this.commonService.presentLoading();
    loading.present();
    this.paramsService.flota( query ).subscribe( response => {
      loading.dismiss();
      if ( tipo === 'FLOTAMARCA' ) {
        this.brands = [ ...response.datos ];
      }
      if ( tipo === 'FLOTAMODELO' ) {
        this.models = [ ...response.datos ];
      }
      if ( tipo === 'FLOTATIPO' ) {
        this.types = [ ...response.datos ];
      }

    } );

  }

  /**
   * Información de los tipos de usuarios
   */
  getTipoUsersList() {
    const query = {
      authToken: environment.authToken,
      ParamId: '0',
      Filtro: '',
      Tipo: 'USUARIOTIPO'
    };

    this.paramsService.user( query ).subscribe( response => {
      if ( response.status === 'OK' || response.status === '0' || response.status === 'O' ) {
        this.listTipoUsers = response.datos;
      } else {
        this.presentToast( response.mensaje );
      }
    } );
  }

  /**
   * Información de las ciudades
   */
  getComunaList() {
    const query = {
      authToken: environment.authToken,
      ParamId: '0',
      Filtro: '',
      Tipo: 'COMUNA'
    };

    this.paramsService.places( query ).subscribe( response => {
      if ( response.status === 'OK' || response.status === '0' || response.status === 'O' ) {
        this.listComunas = response.datos;
      } else {
        this.presentToast( response.mensaje );
      }
    } );
  }

  /**
   * Información de las ciudades
   */
  async getCiudadesList( value ) {
    if ( value !== '' ) {
      const query = {
        authToken: environment.authToken,
        ParamId: value,
        Filtro: '',
        Tipo: 'CIUDAD'
      };

      this.progress.type = 'indeterminate';
      this.isLoading = true;
      const response = await this.places( query );
      if ( response.status === 'OK' || response.status === '0' || response.status === 'O' ) {
        this.listCiudades = response.datos;
      } else {
        this.presentToast( response.mensaje );
      }
      this.progress.type = 'determinate';
      this.isLoading = false;

    }
  }

  /**
   * Selecciona archivos del camion
   */
  async selectFilesCamion( event, controlName, tipoImage ) {
    if ( event !== 'false' && event !== null && event !== false ) {
      this.transferImgFile.getMultipleBase64Imgs( event.srcElement.files ).subscribe( async ( file ) => {
        const query = {
          authToken: environment.authToken,
          userID: this.user.userID,
          tipoImg: tipoImage.toString(),
          imagen: file.url
        };

        this.progress.type = 'indeterminate';
        this.isLoading = true;
        const response = await this.saveImage( query );
        if ( response.status === 'OK' || response.status === '0' || response.status === 'O' ) {
          this.CamionForm.controls[ controlName ].setValue( file );
        } else {
          this.presentToast( response.mensaje );
        }
        this.progress.type = 'determinate';
        this.isLoading = false;
      } );
    } else {
      this.transferImgFile.getImg().then( async ( img ) => {
        const query = {
          authToken: environment.authToken,
          userID: this.user.userID,
          tipoImg: tipoImage.toString(),
          imagen: img.url
        };

        this.progress.type = 'indeterminate';
        this.isLoading = true;
        const response = await this.saveImage( query );
        if ( response.status === 'OK' || response.status === '0' || response.status === 'O' ) {
          this.CamionForm.controls[ controlName ].setValue( { url: img.url, alt: img.alt } );
        } else {
          this.presentToast( response.mensaje );
        }
        this.progress.type = 'determinate';
        this.isLoading = false;

      }, ( fail ) => {
        console.log( '[post-form-302]', fail );
      } );
    }
  }

  /**
   * Elimina un archivo de la lista.
   */
  async removeFileCamion( file: Media, controlName: string ) {
    if ( file.id ) {
      const alert = await this.alertCtrl.create( {
        header: 'Eliminar archivo',
        message: '¿Estas seguro de que deseas eliminar este archivo?',
        buttons: [
          {
            text: 'CANCELAR',
            role: 'cancel',
            handler: () => { }
          }, {
            text: 'ACEPTAR',
            handler: () => {
              this.CamionForm.controls[ controlName ].setValue( null );
              this.CamionForm.controls[ controlName ].touched;
            }
          }
        ]
      } );
      await alert.present();
    } else {
      this.CamionForm.controls[ controlName ].setValue( null );
      this.CamionForm.controls[ controlName ].touched;
    }
  }

  /**
   * Selecciona archivos con un boton.
   */
  selectFilesRampla( event, controlName, tipoImage ) {
    if ( event !== 'false' && event !== null && event !== false ) {
      this.transferImgFile.getMultipleBase64Imgs( event.srcElement.files ).subscribe( ( file ) => {
        const query = {
          authToken: environment.authToken,
          userID: this.user.userID,
          tipoImg: tipoImage.toString(),
          imagen: file.url
        }
        this.progress.type = 'indeterminate';
        this.isLoading = true;
        this.userService.saveImage( query ).subscribe( response => {
          this.RamplaForm.controls[ controlName ].setValue( file );
          this.progress.type = 'determinate';
          this.isLoading = false;
        } );
      } );
    } else {
      this.transferImgFile.getImg().then( async ( img ) => {
        const query = {
          authToken: environment.authToken,
          userID: this.user.userID,
          tipoImg: tipoImage.toString(),
          imagen: img.url
        };

        this.progress.type = 'indeterminate';
        this.isLoading = true;
        const response = await this.saveImage( query );
        if ( response.status === 'OK' || response.status === '0' || response.status === 'O' ) {
          this.RamplaForm.controls[ controlName ].setValue( { url: img.url, alt: img.alt } );
        } else {
          this.presentToast( response.mensaje );
        }
        this.progress.type = 'determinate';
        this.isLoading = false;

      }, ( fail ) => {
        console.log( '[post-form-302]', fail );
      } );
    }
  }

  /**
   * Elimina un archivo de la rampla
   */
  async removeFileRampla( file: Media, controlName: string ) {
    if ( file.id ) {
      const alert = await this.alertCtrl.create( {
        header: 'Eliminar archivo',
        message: '¿Estas seguro de que deseas eliminar este archivo?',
        buttons: [
          {
            text: 'CANCELAR',
            role: 'cancel',
            handler: () => { }
          }, {
            text: 'ACEPTAR',
            handler: () => {
              this.RamplaForm.controls[ controlName ].setValue( null );
              this.RamplaForm.controls[ controlName ].touched;
            }
          }
        ]
      } );
      await alert.present();
    } else {
      this.RamplaForm.controls[ controlName ].setValue( null );
      this.RamplaForm.controls[ controlName ].touched;
    }
  }

  /**
   * Selecciona archivos con un boton.
   */
  selectFilesAvatar( event ) {
    if ( event !== 'false' && event !== null && event !== false ) {
      this.transferImgFile.getMultipleBase64Imgs( event.srcElement.files ).subscribe( async ( file ) => {
        const query = {
          authToken: environment.authToken,
          userID: this.user.userID,
          tipoImg: '0',
          imagen: file.url
        };

        this.progress.type = 'indeterminate';
        this.isLoading = true;
        const response = await this.saveImage( query );
        if ( response.status === 'OK' || response.status === '0' || response.status === 'O' ) {
          this.UsuarioForm.controls.avatar.setValue( file );
        } else {
          this.presentToast( response.mensaje );
        }
        this.progress.type = 'determinate';
        this.isLoading = false;
        /* this.api.post( '/user/guardarimg', query ).then( ( response ) => {
        } ).catch( ( error ) => {
          console.log( '[privacy-55]', error );
          this.isLoading = false;
          this.progress.type = 'determinate';
        } ); */
      } );
    } else {
      this.transferImgFile.getImg().then( async ( img ) => {
        const query = {
          authToken: environment.authToken,
          userID: this.user.userID,
          tipoImg: '0',
          imagen: img.url
        }
        this.progress.type = 'indeterminate';
        this.isLoading = true;
        const response = await this.saveImage( query );
        if ( response.status === 'OK' || response.status === '0' || response.status === 'O' ) {
          this.UsuarioForm.controls.avatar.setValue( { url: img.url, alt: img.alt } );
        } else {
          this.presentToast( response.mensaje );
        }
        this.progress.type = 'determinate';
        this.isLoading = false;

      }, ( fail ) => {
        console.log( '[post-form-302]', fail );
      } );
    }
  }

  /**
   * Elimina un archivo de la lista.
   */
  async removeFileAvatar( file: Media ) {
    if ( file.id ) {
      const alert = await this.alertCtrl.create( {
        header: 'Eliminar archivo',
        message: '¿Estas seguro de que deseas eliminar este archivo?',
        buttons: [
          {
            text: 'CANCELAR',
            role: 'cancel',
            handler: () => { }
          }, {
            text: 'ACEPTAR',
            handler: () => {
              this.UsuarioForm.controls.avatar.setValue( null );
              this.UsuarioForm.controls.avatar.touched;
            }
          }
        ]
      } );
      await alert.present();
    } else {
      this.UsuarioForm.controls.avatar.setValue( null );
      this.UsuarioForm.controls.avatar.touched;
    }
  }

  async irLogin() {
    if ( this.isLoading ) { return; }
    const alert = await this.alertCtrl.create( {
      header: 'Eliminar registro',
      message: '¿Estas seguro de que deseas salir del registro?',
      buttons: [
        {
          text: 'CANCELAR',
          role: 'cancel',
          handler: () => { }
        }, {
          text: 'ACEPTAR',
          handler: async () => {
            await this.storage.remove( USER );
            this.router.navigate( [ '/login' ] );
          }
        }
      ]
    } );
    await alert.present();
  }
  /**
   * Presenta un cuadro de mensaje.
   */
  async presentToast( text: string ) {
    const toast = await this.toastCtrl.create( {
      message: text,
      duration: 3000,
      position: 'bottom'
    } );
    await toast.present();
  }

  private async saveImage( query: any ): Promise<UserResponse> {
    return new Promise( resolve => {
      this.userService.saveImage( query ).subscribe( response => resolve( response ) );
    } );
  }

  private async places( query: any ): Promise<ParamsResponse<ParamsDatos>> {
    return new Promise( resolve => {
      this.paramsService.places( query ).subscribe( response => resolve( response ) );
    } );
  }

}
