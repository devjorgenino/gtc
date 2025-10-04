import { Injectable } from '@angular/core';
import { HttpService } from './http.service';
import { Observable, Subject } from 'rxjs';
import { StorageService } from './storage.service';
import { User } from '../interfaces/user';
import { BaseResponse } from '../interfaces/base-response';
import { UserResponse } from './user.service';
import { TOKEN } from './global-constats';

export interface LoginResponse<T> extends BaseResponse {
  token: string;
  authCode: string;
  datos: T;
}
export interface RegisterResponse extends BaseResponse {
  authCode: string;
  userID: string;
  SMSStatus: string;
  SMSMessage: string;
}
@Injectable( {
  providedIn: 'root'
} )
export class AuthService {
  private auth$: Subject<boolean> = new Subject<boolean>();

  constructor(
    private http: HttpService,
    private storage: StorageService,
  ) { }

  login( data: any ): Observable<LoginResponse<User>> {
    return this.http.post( `/user/login`, data );
  }

  register( data: any ): Observable<RegisterResponse> {
    return this.http.post( `/user/registrar`, data );
  }

  validateDeviceCode( data: any ): Observable<UserResponse> {
    return this.http.post( `/user/validarcod`, data );
  }

  recoveryPassword(): Observable<any> {
    return this.http.post( `serviceName` );
  }

  isLoggedIn(): boolean {
    return this.storage.get( TOKEN ) ? true : false;
  }

  /**
   * @description Genera el stream de eventos usando next() para crear el evento
   */
  authSubject( isAuth: boolean ): void {
    this.auth$.next( isAuth );
  }

  /**
   * @description Creación del observer mediante el método asObserver(), el cual sera consumido por el componente
   * @returns Observable
   */
  authObserver(): Observable<boolean> {
    return this.auth$.asObservable();
  }
}
