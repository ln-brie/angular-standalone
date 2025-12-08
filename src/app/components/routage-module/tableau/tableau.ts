import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-tableau',
  imports: [],
  templateUrl: './tableau.html',
  styleUrl: './tableau.css',
})
export class TableauComponent implements OnInit {
  numbers = [2, 3, 8, 5, 1]
  indice = 0
  precedent = this.indice - 1
  suivant = this.indice + 1
  linkP = ""
  linkS = ""

  constructor(private route: ActivatedRoute, private router : Router) {}
  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.indice = Number(params.get('indice')) ?? ""
      this.precedent = this.indice - 1
      this.suivant = this.indice + 1
      if (this.precedent == -1) {
        this.precedent = this.numbers.length-1
      }
  
      if (this.suivant > this.numbers.length - 1) {
        this.suivant = 0
      }
  
      this.linkP = "/tableau/" + this.precedent
      this.linkS = "/tableau/" + this.suivant
    })

  }

  goToPrevious() {
    this.router.navigateByUrl(`/tableau/${this.precedent}`)
  }
  
  goToNext() {
    this.router.navigate(['/tableau', this.suivant])
  }



}
