import { Component, EventEmitter, Input, Output, output } from '@angular/core';
import { Personne } from '../../../models/personne';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-personne-form',
  imports: [FormsModule],
  templateUrl: './personne-form.html',
  styleUrl: './personne-form.css',
})
export class PersonneForm {
  @Input() personne: Personne = {nom: '', prenom : '', age: 0}
  @Output() sendPersonne = new EventEmitter<Personne>()

  validate() {
    this.sendPersonne.emit(this.personne)
  }

}
