import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  setStatusFilter,
  setCategoryFilter,
  setPriorityFilter,
  clearFilters,
} from '../store/slices/filtersSlice';
import { getUniqueCategories } from '../utils/taskUtils';
import './Filters.css';

const Filters = () => {
  const dispatch = useAppDispatch();
  const tasks = useAppSelector((state) => state.tasks.tasks);
  const filters = useAppSelector((state) => state.filters);

  const categories = getUniqueCategories(tasks);
  const hasActiveFilters =
    filters.statusFilter !== 'all' ||
    filters.categoryFilter !== '' ||
    filters.priorityFilter !== 'all';

  return (
    <div className="filters" role="group" aria-label="Task filters">
      <div className="filter-group">
        <label htmlFor="status-filter">Status:</label>
        <select
          id="status-filter"
          value={filters.statusFilter}
          onChange={(e) => dispatch(setStatusFilter(e.target.value))}
          aria-label="Filter by status"
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="priority-filter">Priority:</label>
        <select
          id="priority-filter"
          value={filters.priorityFilter}
          onChange={(e) => dispatch(setPriorityFilter(e.target.value))}
          aria-label="Filter by priority"
        >
          <option value="all">All</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      {categories.length > 0 && (
        <div className="filter-group">
          <label htmlFor="category-filter">Category:</label>
          <select
            id="category-filter"
            value={filters.categoryFilter}
            onChange={(e) => dispatch(setCategoryFilter(e.target.value))}
            aria-label="Filter by category"
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      )}

      {hasActiveFilters && (
        <button
          className="btn-clear-filters"
          onClick={() => dispatch(clearFilters())}
          aria-label="Clear all filters"
        >
          Clear Filters
        </button>
      )}
    </div>
  );
};

export default Filters;

