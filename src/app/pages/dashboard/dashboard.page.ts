import { Component, OnInit } from '@angular/core';
import { Componente } from '../../interfaces/intefaces_menu';
import { Observable } from 'rxjs';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
})
export class DashboardPage implements OnInit {

  Componentes:Observable<Componente[]>

  constructor( private DataService:DataService   ) { }


  ngOnInit() {
    this.Componentes=this.DataService.getHomeOption();
  }

}
