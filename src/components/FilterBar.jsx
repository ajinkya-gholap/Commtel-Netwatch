export default function FilterBar({ filters, sites, resultCount, onFilterChange, onReset }) {
  const isFilterActive =
    filters.query !== '' || filters.status !== 'all' || filters.site !== 'all' || filters.sort !== 'all'

  function updateField(field) {
    return (event) => onFilterChange({ ...filters, [field]: event.target.value })
  }

  return (
    <section className="filter-bar">
      <input
        type="text"
        className="filter-bar__search"
        placeholder="Search name, IP, ID or type…"
        value={filters.query}
        onChange={updateField('query')}
        aria-label="Search devices"
      />

      <select value={filters.status} onChange={updateField('status')} aria-label="Filter by status">
        <option value="all">All statuses</option>
        <option value="online">Online</option>
        <option value="warning">Degraded</option>
        <option value="offline">Offline</option>
      </select>

      <select value={filters.site} onChange={updateField('site')} aria-label="Filter by site">
        <option value="all">All sites</option>
        {sites.map((site) => (
          <option key={site} value={site}>
            {site}
          </option>
        ))}
      </select>

      <select value={filters.sort} onChange={updateField('sort')} aria-label="Sort devices">
        <option value="health">Worst health first</option>
        <option value="name">Name A→Z</option>
        <option value="load">Highest load first</option>
      </select>

      <span className="filter-bar__count">
        {resultCount} {resultCount === 1 ? 'result' : 'results'}
      </span>

      {/* Pattern: && short-circuit — Reset only exists while a filter is active. */}
      {isFilterActive && (
        <button type="button" className="filter-bar__reset" onClick={onReset}>
          Reset
        </button>
      )}
    </section>
  )
}
