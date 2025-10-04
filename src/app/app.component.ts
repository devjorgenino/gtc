import { Component } from '@angular/core';
import { Plugins } from '@capacitor/core';
import { Platform } from '@ionic/angular';
import { PushService } from './services/push.service';
import { Componente } from './interfaces/intefaces_menu';
import { Observable } from 'rxjs';
import { DataService } from './services/data.service';
const { SplashScreen } = Plugins;

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: [ 'app.component.scss' ],
} )
export class AppComponent {

  Componentes:Observable<Componente[]>

  constructor(
    private platform: Platform,
    private pushService:PushService,
    private DataService:DataService,
  ) {
    this.initializeApp();
  }

  initializeApp() {
    this.Componentes=this.DataService.getMenuOPtion();

    this.platform.ready().then(() => {
      this.pushService.configuracionGeneral();
      
    });
  }
}