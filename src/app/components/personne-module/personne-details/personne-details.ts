import { Component, Input, signal } from '@angular/core';
import { Personne } from '../../../models/personne';
import { ActivatedRoute, Router } from '@angular/router';
import { PersonneService } from '../../../services/personne';
import { FormsModule, NgForm } from "@angular/forms";
import { PersonneForm } from "../personne-form/personne-form";

@Component({
  selector: 'app-personne-details',
  imports: [FormsModule, PersonneForm],
  templateUrl: './personne-details.html',
  styleUrl: './personne-details.css',
})
export class PersonneDetailsComponent {
  id: number = 0
  personne = signal<Personne>({})

  constructor(private route: ActivatedRoute, private router: Router, private ps: PersonneService) { }
  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.id = Number(params.get('id'))
      this.ps.findById(this.id).subscribe(p => {
        this.personne.set(p)
      })
    })
  }

  update() {
    this.ps.update(this.personne().id = 0, this.personne()).subscribe(p => {
      this.personne.set(p)
      this.router.navigateByUrl('/personnes')
    })

  }
}
