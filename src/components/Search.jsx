import { X, Search as SearchIcon } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setSearchQuery } from '../store/slices/filtersSlice';
import './Search.css';

const Search = () => {
  const dispatch = useAppDispatch();
  const searchQuery = useAppSelector((state) => state.filters.searchQuery);

  return (
    <div className="search-container">
      <SearchIcon size={20} className="search-icon" />
      <input
        type="text"
        className="search-input"
        placeholder="Search tasks..."
        value={searchQuery}
        onChange={(e) => dispatch(setSearchQuery(e.target.value))}
        aria-label="Search tasks"
      />
      {searchQuery && (
        <button
          className="search-clear"
          onClick={() => dispatch(setSearchQuery(''))}
          aria-label="Clear search"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
};

export default Search;

