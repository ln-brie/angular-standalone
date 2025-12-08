import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-touche',
  imports: [],
  templateUrl: './touche.html',
  styleUrl: './touche.css',
})
export class ToucheComponent {
  @Input() char: string = ''
  @Output() displayChar = new EventEmitter<string>()

  display() {
    this.displayChar.emit(this.char)

  }
}
