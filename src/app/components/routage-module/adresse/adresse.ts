import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-adresse',
  imports: [RouterLink],
  templateUrl: './adresse.html',
  styleUrl: './adresse.css',
})
export class AdresseComponent implements OnInit {
  ville = ''
  cp = ''

  // route = inject(ActivatedRoute)
  constructor(private route : ActivatedRoute) {}
  
  ngOnInit(): void {

    // http://localhost:4200/adresse?ville=angouleme&cp=16000
    // solution asynchrone
    this.route.queryParamMap.subscribe(params => {
      this.ville = params.get('ville') ?? ''
      this.cp = params.get('cp') ?? ''
    })

    // solution synchrone
    // this.ville = this.route.snapshot.queryParamMap.get('ville') ?? ''
    // this.cp = this.route.snapshot.queryParamMap.get('cp') ?? ''


  }

}
