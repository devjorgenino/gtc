import { Injectable } from '@angular/core';
import { HttpService } from './http.service';
import { Observable, Subject } from 'rxjs';
import { User } from '../interfaces/user';
import { BaseResponse } from '../interfaces/base-response';

export interface UserResponse extends BaseResponse {
  userID: string;
}
@Injectable( {
  providedIn: 'root'
} )
export class UserService {
  private user$: Subject<User> = new Subject<User>();

  constructor(
    private http: HttpService
  ) { }

  save( data: any ): Observable<UserResponse> {
    return this.http.post( `/user/guardar`, data );
  }

  saveImage( data: any ): Observable<UserResponse> {
    return this.http.post( `/user/guardarimg` );
  }

  updatePassword( data: any ): Observable<UserResponse> {
    return this.http.post( `/user/modpass` );
  }

  searchImagen( data: any ): Observable<any> {
    return this.http.post( `/userbuscarimg` );
  }

  /**
   * @description Genera el stream de eventos usando next() para crear el evento
   */
  authSubject( user: User ): void {
    this.user$.next( user );
  }

  /**
   * @description Creación del observer mediante el método asObserver(), el cual sera consumido por el componente
   * @returns Observable
   */
  authObserver(): Observable<User> {
    return this.user$.asObservable();
  }
}
