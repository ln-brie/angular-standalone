import { Component } from '@angular/core';
import { Produit } from '../../../models/produit';
import { CommonModule } from '@angular/common';
import { LigneCommande } from '../../../models/ligne-commande';
import { Store } from '@ngrx/store';
import { selectLignes } from '../../../stores/cart/cart.selector';
import { add, addQty, deleteLine, reduceQty } from '../../../stores/cart/cart.action';

@Component({
  selector: 'app-panier',
  imports: [CommonModule],
  templateUrl: './panier.html',
  styleUrl: './panier.css',
})
export class PanierComponent {

  produits: Produit[] = [
      { nom: "banane", prix: 3, quantite: 10 },
      { nom: "fraise", prix: 10, quantite: 20 },
      { nom: "poivron", prix: 5, quantite: 10 }
    ]

  lignes: LigneCommande[] = [
  ]


  constructor(private store: Store) {
    this.store.select(selectLignes).subscribe(v => this.lignes = v)
  }

  ajouterLigne(p : Produit) {
    this.store.dispatch(add({ligne : {produit : p, quantite: 1}}))
  }

  ajouter(index: number) {
    this.store.dispatch(addQty({ index: index }))
    // l.quantite!++
  }

  retirer(index: number) {
    this.store.dispatch(reduceQty({ index: index }))
    // l.quantite!--
  }

  supprimer(i: number) {
    this.store.dispatch(deleteLine({ index: i }))
  }

}
