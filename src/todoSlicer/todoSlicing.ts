
import { createSelector } from "@reduxjs/toolkit"; 
import type { RootState } from "./index";
export const selectAllTodos = (state: RootState) => state.todo.todos; 

export const selectCurrentFilter = (state: RootState) => state.todo.filter;

export const selectVisibleTodos = createSelector(
    [selectAllTodos, selectCurrentFilter],
    (todos, filter) => {
        switch (filter) {
            case 'ACTIVE':
                return todos.filter(todo => !todo.completed && todo.id !== 0); 
            case 'COMPLETED':
                return todos.filter(todo => todo.completed);
            case 'ALL':
            default:
                return todos.filter(todo => todo.id !== 0);
        }
    }
);