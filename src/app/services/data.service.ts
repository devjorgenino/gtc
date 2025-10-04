import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Componente } from '../interfaces/intefaces_menu';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  constructor(private http: HttpClient) { }


  getMenuOPtion(){
    return this.http.get<Componente[]>('assets/data/menu.json');
  }

  getHomeOption() {
    return this.http.get<Componente[]>('assets/data/home.json');
  }

}
