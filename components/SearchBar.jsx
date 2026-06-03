"use client";

function SearchBar({
  filterText,
  inStockOnly,
  onFilterTextChange,
  onInStockOnlyChange,
}) {
  return (
    <div className="search-bar">
      <div className="search-input-wrapper">
        <span className="search-icon">🔍</span>
        <input
          id="search-input"
          type="text"
          value={filterText}
          onChange={(e) => onFilterTextChange(e.target.value)}
          placeholder="Search products..."
          className="search-input"
        />
        {filterText && (
          <button
            className="clear-btn"
            onClick={() => onFilterTextChange("")}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>
      <label className="checkbox-label" htmlFor="instock-checkbox">
        <input
          id="instock-checkbox"
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => onInStockOnlyChange(e.target.checked)}
          className="checkbox-input"
        />
        <span className="checkbox-custom"></span>
        Only show products in stock
      </label>
    </div>
  );
}

export default SearchBar;
