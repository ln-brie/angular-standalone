import { Component, QueryList, ViewChildren } from '@angular/core';
import { VilleComponent } from '../ville/ville';

@Component({
  selector: 'app-pays',
  imports: [VilleComponent],
  templateUrl: './pays.html',
  styleUrl: './pays.css',
})
export class PaysComponent {

  villes = ['Marseille', 'Lyon', 'Paris']

  // updateVille(v : string, index : number) {
  //   this.villes[index] = v

  // }

}
