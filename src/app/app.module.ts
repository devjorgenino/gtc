import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';
import { IonicModule, IonicRouteStrategy } from '@ionic/angular';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { NativeStorage } from '@ionic-native/native-storage/ngx';
import { OneSignal } from '@ionic-native/onesignal/ngx';
import { File } from '@ionic-native/file/ngx';
import { FilePath } from '@ionic-native/file-path/ngx';
import { CallNumber } from '@ionic-native/call-number/ngx';
import { LaunchNavigator } from '@ionic-native/launch-navigator/ngx';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { StorageService } from './services/storage.service';
import { NotificationService } from './services/notification.service';
import { TransferImgFileService } from './services/transfer-img-file.service';
import { HttpInterceptorService } from './services/http-interceptor.service';


@NgModule( {
  declarations: [ AppComponent ],
  entryComponents: [],
  imports: [
    HttpClientModule,
    BrowserModule,
    IonicModule.forRoot(),
    AppRoutingModule
  ],
  providers: [
    CallNumber,
    LaunchNavigator,
    File,
    FilePath,
    NativeStorage,
    OneSignal,
    ReactiveFormsModule,
    FormsModule,
    StorageService,
    NotificationService,
    TransferImgFileService,
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    { provide: HTTP_INTERCEPTORS, useClass: HttpInterceptorService, multi: true },
  ],
  bootstrap: [ AppComponent ],
  schemas: [ CUSTOM_ELEMENTS_SCHEMA ]

} )
export class AppModule { }
