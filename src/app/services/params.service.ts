import { Injectable } from '@angular/core';
import { HttpService } from './http.service';
import { Observable } from 'rxjs';
import { BaseResponse } from '../interfaces/base-response';
import { ParamsDatos } from '../interfaces/models';

export interface ParamsResponse<T> extends BaseResponse {
  datos: T[];
}

@Injectable( {
  providedIn: 'root'
} )
export class ParamsService {

  constructor(
    private http: HttpService
  ) { }


  places( data: any ): Observable<ParamsResponse<ParamsDatos>> {
    return this.http.post( '/params/lugares', data );
  }

  flota( data: any ): Observable<ParamsResponse<ParamsDatos>> {
    return this.http.post( '/params/flota', data );
  }

  user( data: any ): Observable<ParamsResponse<ParamsDatos>> {
    return this.http.post( '/params/user', data );
  }
}
