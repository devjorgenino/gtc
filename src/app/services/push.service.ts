import { Injectable } from '@angular/core';
import { OneSignal } from '@ionic-native/onesignal/ngx';


@Injectable({
  providedIn: 'root'
})
export class PushService {

  userId: string;

  constructor(private oneSignal: OneSignal) {
  }


  async configuracionGeneral() {

    this.oneSignal.startInit('e76185e5-5634-44c4-bd38-65961fbddd92', '730730106013');

    this.oneSignal.inFocusDisplaying(this.oneSignal.OSInFocusDisplayOption.InAppAlert);

    this.oneSignal.handleNotificationReceived().subscribe((noti) => {
      console.log('Notificacion Recibida', noti);
    });

    this.oneSignal.handleNotificationOpened().subscribe(async (noti) => {
      console.log('Notificacion Abierta', noti);
    });

    this.oneSignal.getIds().then(info => {
      this.userId = info.userId;
      console.log(this.userId);
    });

    this.oneSignal.endInit();
  }
}
