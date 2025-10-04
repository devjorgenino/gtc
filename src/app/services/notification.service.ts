import { Injectable, EventEmitter } from '@angular/core';
import { Platform } from '@ionic/angular';
import { StorageService } from './storage.service';
import { OneSignal, OSNotification, OSNotificationPayload } from '@ionic-native/onesignal/ngx';
import { FIREBASE_TOKEN, MESSAGES_ONESIGNAL } from './global-constats';
import { TokenFirebase } from '../interfaces/models';


@Injectable( {
  providedIn: 'root'
} )
export class NotificationService {

  mensajes: OSNotificationPayload[] = [];
  pushListener = new EventEmitter<OSNotificationPayload>();

  constructor(
    private platform: Platform,
    public storage: StorageService,
    private oneSignal: OneSignal,
  ) {
    this.obtenerNotificaciones();
  }

  async getMessages() {
    await this.obtenerNotificaciones();
    return [ ...this.mensajes ];
  }

  async configurationOnpush() {
    this.oneSignal.startInit( '3c603a26-8343-4e57-b763-4dfa62ec27eb', '567595743880' );
    this.oneSignal.inFocusDisplaying( this.oneSignal.OSInFocusDisplayOption.Notification );

    this.oneSignal.handleNotificationReceived().subscribe( ( noti ) => {
      console.log( 'notificacion recibida', noti );
      this.notificacionRecibida( noti );
    } );

    this.oneSignal.handleNotificationOpened().subscribe( async ( noti ) => {
      console.log( 'notificacion ingresada', noti );
      await this.notificacionRecibida( noti.notification );
    } );


    this.oneSignal.getIds().then( info => {
      this.storage.store( FIREBASE_TOKEN, info );
    } );

    const firebaseToken: TokenFirebase = await this.storage.get( FIREBASE_TOKEN ) as TokenFirebase;


    this.oneSignal.endInit();
  }

  async notificacionRecibida( noti: OSNotification ) {
    await this.obtenerNotificaciones();

    const payload = noti.payload;

    const existPush = this.mensajes.find( mensaje => mensaje.notificationID === payload.notificationID );

    if ( existPush ) {
      return;
    }

    this.mensajes.unshift( payload );
    this.pushListener.emit( payload );

    await this.guardarNotificaciones();
  }
  async guardarNotificaciones() {
    await this.storage.store( MESSAGES_ONESIGNAL, this.mensajes );
  }
  async obtenerNotificaciones() {
    this.mensajes = await this.storage.get( MESSAGES_ONESIGNAL ) as any || [];
    return this.mensajes;
  }
  async configurarUserid( userID ) {
    this.oneSignal.setExternalUserId( userID );
    await this.oneSignal.getIds().then( async ( Ids ) => {
      this.storage.store( FIREBASE_TOKEN, Ids );
    } );
  }
}
