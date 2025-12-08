import { Component, inject, OnInit, signal } from '@angular/core';
import { PersonneService } from '../../../services/personne';
import { Personne } from '../../../models/personne';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PersonneForm } from "../personne-form/personne-form";

@Component({
  selector: 'app-personne',
  imports: [FormsModule, PersonneForm],
  templateUrl: './personne.html',
  styleUrl: './personne.css',
})
export class PersonneComponent implements OnInit {
  personnes = signal<Personne[]>([])
  personne: Personne = { nom: '', prenom: '', age: 0 }
  erreur = signal<string | null>(null)

  constructor(private ps: PersonneService, private router: Router) { }
  ngOnInit(): void {
    this.ps.findAll().subscribe({ 
      next: res => {
      this.personnes.set(res)
    },
      error: (err) => {
        this.erreur.set('Problème de récupération des données')
      }
  })
  }

  ajouter() {
    this.ps.save(this.personne).subscribe({
      next: p => {
        this.personnes.set([...this.personnes(), p])
        this.personne = { nom: '', prenom: '', age: 0 }
      },
      error: (err) => {
        this.erreur.set('Problème d\'insertion de données')
      }
    })
  }


  supprimer(id: number = 0) {
    this.ps.remove(id).subscribe(() => {
      this.personnes.set(this.personnes().filter(p => p.id != id))
    }
    )
  }

  details(id: number = 0) {
    this.router.navigateByUrl(`/personnes/${id}`)

  }

}
