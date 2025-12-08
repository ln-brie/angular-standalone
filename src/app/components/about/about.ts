import { Component } from '@angular/core';
import Stagiaire from '../../classes/stagiaire';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { GetCharPipe } from '../../pipes/get-char-pipe';
import { EvenValuePipe } from '../../pipes/even-value-pipe';
import { CompteurComponent } from "../interaction-module/compteur/compteur";

@Component({
  selector: 'app-about',
  imports: [CommonModule, RouterLink, GetCharPipe, EvenValuePipe, CompteurComponent],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class AboutComponent {

  title = 'angular-standalone';
  stagiaire = new Stagiaire(100, "Morgendorfer", "Daria")
  stagiaire2 = new Stagiaire(100, "Morgendorfer")
  numbers = [2, 5, 5, 9]
  auj = Date.now();
  tab = [3, 4, 5, 6, 6, 9, 8]

  constructor(private router: Router) {}
  afficherBonjour() {
    return "Bonjour"
  }

  alertBonjour() {
    alert("bonjour");
  }

  isDisabled = true;
  switchBtn() {
    this.isDisabled = !this.isDisabled
  }

  afficherTexte(event: Event) {
    // le dernier caractère
    console.log((event as InputEvent).data)

    // le contenu de l'élément
    console.log((event.target as HTMLInputElement).value)
  }

  stagiaires: Array<Stagiaire> = [
    new Stagiaire(100, 'Wick', 'John'),
    new Stagiaire(101, 'Abruzzi', 'John'),
    new Stagiaire(102, 'Marley', 'Bob'),
    new Stagiaire(103, 'Segal', 'Steven')
  ];

  moyennes: number[] = [18, 5, 11, 15]

  couleur = 'white'
  bgCouleur = 'tomato'
  style = {
    color: 'white',
    backgroundColor: 'dodgerblue'
  }

  firstname = "Daria"
  lastname = "Morgendorfer"

  codePostal = "16000"
  ville = "Angoulême"

  goToStagiaire() {
    // this.router.navigateByUrl('/stagiaire/Morgendorfer/Quinnie')
    this.router.navigate(['/stagiaire', this.lastname, this.firstname])
  }
  goToAdresse() {
    // this.router.navigateByUrl('/stagiaire/Morgendorfer/Quinnie')
    this.router.navigate(
      ['/adresse'],
      {
        queryParams: {
          cp : this.codePostal,
          ville : this.ville
        }
      }
    )
  }

}

