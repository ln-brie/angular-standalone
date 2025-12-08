import { Component, QueryList, ViewChild, viewChild, ViewChildren } from '@angular/core';
import { FilsComponent } from '../fils/fils';

@Component({
  selector: 'app-pere',
  imports: [FilsComponent],
  templateUrl: './pere.html',
  styleUrl: './pere.css',
})

// @Input et input
export class PereComponent {
  nom = "Udo Kier"
  ville = "Marseille"
  @ViewChild(FilsComponent) fils!: FilsComponent
  @ViewChildren(FilsComponent) allfils!: QueryList<FilsComponent>
  // fils = viewChild(FilsComponent)

  premierEnfant() {
    console.log(this.fils);
    console.log(this.fils?.ville())
  }
  
  tousLesEnfants() {
    this.allfils.forEach(f => { console.log(f.ville())
    });

  }
}


