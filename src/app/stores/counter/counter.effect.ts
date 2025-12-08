import { Actions, createEffect, ofType } from "@ngrx/effects";
import { Store } from "@ngrx/store";
import { addBy, decrement, increment, updateSigne } from "./counter.action";
import { map, withLatestFrom } from "rxjs";
import { selectValeur } from "./counter.selector";

export class CounterEffect {
    constructor(
        private actions$: Actions,
        private store: Store
    ) { }

    updateSigneOnCountChange = createEffect(() =>
        this.actions$.pipe(
            ofType(increment, decrement, addBy), // actions qui déclenche l'effect
            withLatestFrom(this.store.select(selectValeur)), // la valeur qui déclenche la vérification du signe
            map(([action, value]) => {
                const signe = value > 0 ? 'positif' : value == 0 ? 'nul' : 'negatif'
                return updateSigne({ signe })
            })
        )
    )
}