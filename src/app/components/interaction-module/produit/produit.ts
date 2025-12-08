import { Component, EventEmitter, Input, input, Output } from '@angular/core';
import { Produit } from '../../../models/produit';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { add } from '../../../stores/cart/cart.action';

@Component({
  selector: 'app-produit',
  imports: [FormsModule],
  templateUrl: './produit.html',
  styleUrl: './produit.css',
})
export class ProduitComponent {
  @Input({ required: true }) produit: Produit = { nom: '', prix: 0, quantite: 0 }

  quantite = 0
  produitId = 0
  constructor(private store : Store) {
  }
  @Output() sendQte = new EventEmitter<number>()


  // ajouter() {
  //   this.sendQte.emit(this.quantite) 
  // }
  ajouter() {
    this.store.dispatch(add({ligne: {produit : this.produit, quantite : this.quantite}}))
    this.sendQte.emit() 
  }

}
