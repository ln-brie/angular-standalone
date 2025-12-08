import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { addBy, decrement, increment, updateSigne } from '../../../stores/counter/counter.action';
import { selectSigne, selectValeur } from '../../../stores/counter/counter.selector';
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-compteur',
  imports: [FormsModule],
  templateUrl: './compteur.html',
  styleUrl: './compteur.css',
})
export class CompteurComponent {
  valeur = 0
  add = 0
  signe = 'nul'
  constructor(private store: Store) {
    store.select(selectValeur).subscribe(v => this.valeur = v)
    store.select(selectSigne).subscribe(v => this.signe = v)
  }

  increment() {
    this.store.dispatch(increment())
  }
  decrement() {
    this.store.dispatch(decrement())
  }
  
  ajouter() {
    this.store.dispatch(addBy({value: this.add}))
  }

}
