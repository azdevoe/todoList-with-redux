import { useAppDispatch, useAppSelector } from "../hooks/useStote";
import { deleter } from "../todoSlicer/todoSlice";
import { completed } from "../todoSlicer/todoSlice";
import FilterButtons from "./filterButtons";
import { selectVisibleTodos } from "../todoSlicer/todoSlicing";



function TodoList() {
    // 💡 IMPROVEMENT: Use the smart selector that automatically filters based on state.todo.filter
    const todos = useAppSelector(selectVisibleTodos);
    const dispatch = useAppDispatch();

    const handleCompleted = (id: number) => {
        dispatch(completed({ id }));
    }

    const handleDelete = (id: number) => {
        dispatch(deleter(id));
    }

    return (
        <div>
            {/* Renders the filter buttons (ALL, ACTIVE, COMPLETED) */}
            <FilterButtons/>
            
            {/* 💡 IMPROVEMENT: Handle the initial dummy item (id: 0) if it still exists in the filtered list */}
            {todos.length === 0 ? (
                <p style={{color:"skyblue"}}>No todos found for the current filter.</p>
            ) : (
                <ol>
                    {/* The 'todos' here are already filtered by selectVisibleTodos */}
                    {todos.map(todo => 
                        <li 
                            key={todo.id}
                            // Optional: Strikethrough completed items for better UX
                            style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}
                        >
                            <span style={{ marginRight: '10px',color:'skyblue' }}>
                                {todo.text} 
                            </span>
                            <button 
                                onClick={() => handleCompleted(todo.id)}
                                style={{ marginRight: '5px' }}
                            >
                                {todo.completed ? 'Mark Active' : 'Mark Completed'}
                            </button>
                            <button 
                                onClick={() => handleDelete(todo.id)}
                                style={{ color: 'red' }}
                            >
                                Delete
                            </button>
                        </li>
                    )}
                </ol>
            )}
        </div>
    );
}

export default TodoList;