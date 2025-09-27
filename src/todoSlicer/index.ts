import { configureStore } from "@reduxjs/toolkit";
import {todoSlice} from './todoSlice'


export const todoStore = configureStore({
    reducer:{
        todo:todoSlice.reducer
    }
})

export type RootState =  ReturnType<typeof todoStore.getState>
export type AppDispatch = typeof todoStore.dispatch