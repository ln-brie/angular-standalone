import { Component, input, Input } from '@angular/core';

@Component({
  selector: 'app-fils',
  imports: [],
  templateUrl: './fils.html',
  styleUrl: './fils.css',
})
export class FilsComponent {
  // @Input({ required: true}) ville = "Angoulême"
  // @Input() ville = "Angoulême"
  ville = input<string>('Angoulême')

}
