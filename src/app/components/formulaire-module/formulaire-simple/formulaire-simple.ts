import { Component } from '@angular/core';
import { Form, FormsModule, NgForm } from '@angular/forms';
import { Personne } from '../../../models/personne';

@Component({
  selector: 'app-formulaire-simple',
  imports: [FormsModule],
  templateUrl: './formulaire-simple.html',
  styleUrl: './formulaire-simple.css',
})
export class FormulaireSimpleComponent {
  personne: Personne = {}
  liste: Personne[] = []

  logData(form: NgForm) {
    let p: Personne = form.value
    // p = { ...this.personne } // crée un clone de l'objet
    this.liste.push(p)
    form.reset()
  }



  // solution 1 (pas utilisée)

  // showName(event : Event) {
  //   this.nom = (event.target as HTMLInputElement).value
  // }

  // showName(value: string) {
  //   this.nom = value
  // }

  // solution 2 -> ngModel

}
