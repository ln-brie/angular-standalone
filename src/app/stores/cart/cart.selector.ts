import { createFeatureSelector, createSelector } from "@ngrx/store";
import { CartState } from "./cart.state";


export const selectCartState = createFeatureSelector<CartState>('cart')


export const selectLignes = createSelector(
    selectCartState,
    (state) => state.lignes
)

export const selectNombreProduits = createSelector(
    selectCartState,
    (state) => state.lignes.length
)

export const selectQuantiteTotale = createSelector(
    selectCartState,
    (state) => state.lignes.map(lc => lc.quantite).reduce((p, c) => p + c, 0)
)
