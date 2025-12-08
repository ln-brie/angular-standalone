import { Component, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { ProduitComponent } from '../produit/produit';
import { FormsModule, NgForm } from '@angular/forms';
import { Produit } from '../../../models/produit';

@Component({
  selector: 'app-primeur',
  imports: [ProduitComponent, FormsModule],
  templateUrl: './primeur.html',
  styleUrl: './primeur.css',
})
export class PrimeurComponent {
  produits: Produit[] = [
    { nom: "banane", prix: 3, quantite: 10 },
    { nom: "fraise", prix: 10, quantite: 20 },
    { nom: "poivron", prix: 5, quantite: 10 }
  ]

  @ViewChildren(ProduitComponent) produits_c !: QueryList<ProduitComponent>

  produit: Produit = { nom: "", prix: 0, quantite: 0 };

  total = 0

  ajouter(form: NgForm) {
    let p: Produit = form.value
    this.produits.push(p)
    form.reset()
  }

  ajoutPanier(index: number) {

    let p = this.produits[index]
    let produit_c = this.produits_c.get(index)
    if (p.quantite != undefined && p.prix != undefined && produit_c) {
      this.total += p.prix * produit_c.quantite
      //p.quantite -= produit_c.quantite
    }
  }
  // ajoutPanier(qte : number, index : number) {
  //   let p = this.produits[index]
  // if (p.quantite != undefined && p.prix != undefined) {
  //   this.total += p.prix * qte
  //   p.quantite -= qte
  // }



}
