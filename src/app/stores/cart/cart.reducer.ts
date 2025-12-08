import { createReducer, on } from "@ngrx/store";
import { CartState } from "./cart.state";
import { add, addQty, deleteLine, reduceQty } from "./cart.action";


export const initialState: CartState = { lignes: [] }

export const cartReducer = createReducer(
    initialState,
    on(add, (state, { ligne }) => {
        const lcs = [...state.lignes, ligne]
        return ({...state, lignes: lcs})
    }),
    on(addQty, (state, { index }) => ({ ...state, valeur: state.lignes[index].quantite + 1 })),
    on(reduceQty, (state, { index }) => ({ ...state, valeur: state.lignes[index].quantite - 1 })),
    on(deleteLine, (state, { index }) => ({ ...state, valeur: state.lignes.splice(index, 1) }))
)