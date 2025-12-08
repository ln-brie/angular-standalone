import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { combineLatest } from 'rxjs';

@Component({
  selector: 'app-calcul',
  imports: [],
  templateUrl: './calcul.html',
  styleUrl: './calcul.css',
})
export class CalculComponent implements OnInit {
  value1 = 0
  value2 = 0
  operator = '';
  op = ''
  resultat = 0

  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
    combineLatest([this.route.paramMap, this.route.queryParamMap])
      .subscribe(([params, queries]) => {
        this.operator = params.get("op") ?? ''
        this.value1 = Number(queries.get('value1')) ?? 0
        this.value2 = Number(queries.get('value2')) ?? 0
      })

    switch (this.operator) {
      case 'plus':
        this.op = "+"
        this.resultat = this.value1 + this.value2
        break;

      case 'moins':
        this.op = "-"
        this.resultat = this.value1 - this.value2
        break;

      case 'fois':
        this.op = "*"
        this.resultat = this.value1 * this.value2
        break;

      case 'div':
        this.op = "/"
        this.resultat = this.value1 / this.value2
        break;
    }


  }

}
