import { createAction, props } from "@ngrx/store";
import { LigneCommande } from "../../models/ligne-commande";

export const add = createAction('[Cart] Add', props<{ ligne: LigneCommande }>())
export const addQty = createAction('[Cart] AddQty', props<{ index: number }>())
export const reduceQty = createAction('[Cart] ReduceQty', props<{ index: number }>())
export const deleteLine = createAction('[Cart] DeleteLine', props<{ index : number}>())