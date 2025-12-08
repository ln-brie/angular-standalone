import { Component, OnDestroy, OnInit, signal, Signal } from '@angular/core';
import { interval, map, Observable, Observer, Subscription, take } from 'rxjs';

@Component({
  selector: 'app-observable',
  imports: [],
  templateUrl: './observable.html',
  styleUrl: './observable.css',
})
export class ObservableComponent implements OnInit, OnDestroy {
  subscription: Subscription|null = null
  valeurs = signal<number[]>([]);
  state = signal<string>('');
  
  ngOnInit(): void {
    const observable$ : Observable<number> = interval(1000)
    .pipe(
      take(10),
      map(v => v*2)
    )
    this.subscription = observable$.subscribe({
      next: (v) => this.valeurs.update(arr => [...arr, v]),
      error: (e) => this.state.set(e),
      complete: () => this.state.set("Fin")
    })    
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
}
