import { Component, OnInit, ViewChild } from '@angular/core';
import { ModalController, ActionSheetController } from '@ionic/angular';
import { DatatableComponent } from '@swimlane/ngx-datatable';
import { StorageService } from '../../shared/providers';
import { DetailsComponent } from './modals/details/details.component';
import { USER } from '../../shared/global-constats';
import { User } from '../../shared/interfaces/user';
@Component( {
  selector: 'app-events-office',
  templateUrl: './events-office.page.html',
  styleUrls: [ './events-office.page.scss' ],
} )
export class EventsOfficePage implements OnInit {
  rows = [
    {
      titulo: 'Evento 1',
      ubicacion: 'Valp - Santiago',
      transporte: {
        chofer: 'Jmunoz',
        camion: 'Aperez',
      },
    }
  ];
  temp = [];
  @ViewChild( DatatableComponent ) table: DatatableComponent;
  user: User = {};

  constructor(
    private modalCtrl: ModalController,
    public actionSheetController: ActionSheetController,
    private storage: StorageService,
  ) {
    this.temp = [ ...this.rows ];

  }

  async ngOnInit() {
    const user: User = await this.storage.get( USER ) as User;
    if ( user && !user.hasOwnProperty( 'avatar' ) ) { user.avatar = {}; }
    this.user = user;

  }

  updateFilter( event ) {
    const val = event.target.value.toLowerCase();
    // filter our data
    const temp = this.temp.filter( ( d ) => {
      return d.usuario.toLowerCase().indexOf( val ) !== -1 || !val;
    } );

    // update the rows
    this.rows = temp;
    // Whenever the filter changes, always go back to the first page
    this.table.offset = 0;
  }
  async detailModal() {
    try {
      const modal = await this.modalCtrl.create( {
        component: DetailsComponent,
        componentProps: {
          name: 'hola'
        }
      } );
      await modal.present();
      modal.onDidDismiss().then( ( detail: any ) => {
        console.log( detail );
      } );
    } catch ( error ) {
      console.log( error );
    }
  }
}
