import { createSlice,  type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "./index";

interface upper{
    id:number,
    text:string,
    completed:boolean
}
export type filt = 'ALL'|'ACTIVE'|'COMPLETED'
interface full{
    todos: upper[],
    filter: filt
}

 const initialValue:full =
{
    todos:[{
        id:0,
        text:'',
        completed:false
    }],
    filter:'ACTIVE'
}

export interface ChangeFilterPayload {
    todoId: number;
    newFilter: filt;
}
export const todoSlice = createSlice({
    name:'todoSlice',
    initialState:initialValue,
    reducers:{
        completed: (state, action: PayloadAction<Pick<upper, "id">>) => {
            const todo = state.todos.find(todo => todo.id === action.payload.id);
            if (todo) {
                todo.completed = !todo.completed;
            }
        },
        add: function(state,actions:PayloadAction<string>){
            state.todos.push({
                id:Math.floor(Math.random()*1800),
                text:actions.payload,
                completed: false
            })
        },
        deleter: function(state,action:PayloadAction<number>){
            state.todos =state.todos.filter((item)=>{
                return item.id !== action.payload
            })
        },
        changeFilter: function(state, action:PayloadAction<ChangeFilterPayload>){
                const yy = state.todos.find((ff)=> ff.id === action.payload.todoId)

                if(yy){
                    state.filter = action.payload.newFilter
                }
        },
        setFilter: function(state, action: PayloadAction<filt>){
            state.filter = action.payload;
        }
    }
})

export const {completed,add,deleter,changeFilter,setFilter} =todoSlice.actions
export const selectTodo =  (state:RootState)=> state.todo.todos
export const selectFilter = (state: RootState)=> state.todo.filter