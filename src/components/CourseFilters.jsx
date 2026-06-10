const filters = ["All", "Featured", "Technology", "Business", "Productivity", "Career"];

export default function CourseFilters({ activeFilter, onFilterChange }) {
  return (
    <div className="filter-chips" role="group" aria-label="Filter courses">
      {filters.map((filter) => (
        <button
          key={filter}
          className={`filter-chip${activeFilter === filter ? " is-active" : ""}`}
          type="button"
          aria-pressed={activeFilter === filter}
          onClick={() => onFilterChange(filter)}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
