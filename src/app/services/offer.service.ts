import { Injectable } from '@angular/core';
import { HttpService } from './http.service';
import { Observable } from 'rxjs';
import { BaseResponse } from '../interfaces/base-response';

export interface OfferResponse extends BaseResponse {
  regID: string;
}
export interface DataOfferResponse<T> extends BaseResponse {
  datos?: T[];
  notificar?: T[];
}

@Injectable( {
  providedIn: 'root'
} )
export class OfferService {

  constructor(
    private http: HttpService
  ) { }

  save( data: any ): Observable<OfferResponse> {
    return this.http.post( '/oferta/' );
  }

  list( data: any ): Observable<DataOfferResponse<any>> {
    return this.http.post( '/oferta/listar' );
  }

  publish( data: any ): Observable<DataOfferResponse<any>> {
    return this.http.post( '/oferta/publicar' );
  }

  consult( data: any ): Observable<BaseResponse> {
    return this.http.post( '/oferta/consultar' );
  }

  decline( data: any ): Observable<BaseResponse> {
    return this.http.post( '/oferta/declinar  ' );
  }

  postulate( data: any ): Observable<BaseResponse> {
    return this.http.post( '/oferta/postular' );
  }

  myOffers( data: any ): Observable<DataOfferResponse<any>> {
    return this.http.post( '/oferta/misofertas' );
  }

  schedule( data: any ): Observable<DataOfferResponse<any>> {
    return this.http.post( '/oferta/agenda' );
  }
}
