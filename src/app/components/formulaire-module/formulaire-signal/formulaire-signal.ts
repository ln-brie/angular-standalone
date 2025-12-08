import { Component, signal } from '@angular/core';
import { form, Field } from '@angular/forms/signals';
import { FormsModule } from '@angular/forms';
import { Person } from '../../../models/person';

@Component({
  selector: 'app-formulaire-signal',
  imports: [Field, FormsModule],
  templateUrl: './formulaire-signal.html',
  styleUrl: './formulaire-signal.css',
})
export class FormulaireSignalComponent {
  personneModel = signal<Person>({
    nom: '',
    prenom: '',
    age: 0
  })

  personneForm = form(this.personneModel)

  afficher() {
    console.log(this.personneModel());
    this.personneModel.set({
      nom: '',
      prenom: '',
      age: 0
    })

  }

}
