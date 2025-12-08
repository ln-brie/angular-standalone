import { Component, EventEmitter, Input, model, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ville',
  imports: [FormsModule],
  templateUrl: './ville.html',
  styleUrl: './ville.css',
})
export class VilleComponent {
  // @Input() ville : string = ""
  // @Output() villeChange = new EventEmitter<string>()
  // update() {
  //   this.villeChange.emit(this.ville)

  // }
  ville = model<string>()
}
