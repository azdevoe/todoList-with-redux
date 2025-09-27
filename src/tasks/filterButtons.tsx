// src/components/FilterButtons.tsx
import { useAppDispatch, useAppSelector } from "../hooks/useStote";
import { setFilter, selectFilter,type filt } from "../todoSlicer/todoSlice"; // Assuming you exported 'filt'

export default function FilterButtons() {
    const dispatch = useAppDispatch();
    const currentFilter = useAppSelector(selectFilter); // Get current filter for styling

    const handleFilterChange = (newFilter: filt) => {
        dispatch(setFilter(newFilter));
    };

    const filters: filt[] = ['ALL', 'ACTIVE', 'COMPLETED'];

    return (
        <div style={{ marginBottom: '20px' }}>
            {filters.map(filter => (
                <button
                    key={filter}
                    onClick={() => handleFilterChange(filter)}
                    // Optional: Style the active button
                    style={{ 
                        fontWeight: currentFilter === filter ? 'bold' : 'normal',
                        marginRight: '10px'
                    }}
                >
                    {filter.charAt(0) + filter.slice(1).toLowerCase()}
                </button>
            ))}
        </div>
    );
}