export default function FilterPanel({
  filters,
  onToggleListFilter,
  onChangeField,
  onReset
}) {
  return (
    <aside className="filter-panel">
      <h3>Filters</h3>

      <div className="filter-group">
        <label>Customer Region</label>
        {["North", "South", "East", "West"].map(region => (
          <div key={region} className="filter-item">
            <input
              type="checkbox"
              checked={filters.regions.includes(region)}
              onChange={() => onToggleListFilter("regions", region)}
            />
            <span>{region}</span>
          </div>
        ))}
      </div>

      <div className="filter-group">
        <label>Gender</label>
        {["Male", "Female", "Other"].map(g => (
          <div key={g} className="filter-item">
            <input
              type="checkbox"
              checked={filters.genders.includes(g)}
              onChange={() => onToggleListFilter("genders", g)}
            />
            <span>{g}</span>
          </div>
        ))}
      </div>

      <div className="filter-group">
        <label>Age Range</label>
        <div className="age-range">
          <input
            type="number"
            placeholder="Min"
            value={filters.minAge}
            onChange={(e) => onChangeField("minAge", e.target.value)}
          />
          <span>–</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.maxAge}
            onChange={(e) => onChangeField("maxAge", e.target.value)}
          />
        </div>
      </div>

      <div className="filter-group">
        <label>Product Category</label>
        {["Electronics", "Groceries", "Clothing"].map(cat => (
          <div key={cat} className="filter-item">
            <input
              type="checkbox"
              checked={filters.productCategories.includes(cat)}
              onChange={() => onToggleListFilter("productCategories", cat)}
            />
            <span>{cat}</span>
          </div>
        ))}
      </div>

      <div className="filter-group">
        <label>Tags</label>
        {["New", "Sale", "Popular"].map(tag => (
          <div key={tag} className="filter-item">
            <input
              type="checkbox"
              checked={filters.tags.includes(tag)}
              onChange={() => onToggleListFilter("tags", tag)}
            />
            <span>{tag}</span>
          </div>
        ))}
      </div>

      <div className="filter-group">
        <label>Payment Method</label>
        {["Cash", "Card", "UPI", "Wallet"].map(pm => (
          <div key={pm} className="filter-item">
            <input
              type="checkbox"
              checked={filters.paymentMethods.includes(pm)}
              onChange={() => onToggleListFilter("paymentMethods", pm)}
            />
            <span>{pm}</span>
          </div>
        ))}
      </div>

      <div className="filter-group">
        <label>Date Range</label>
        <div className="date-range">
          <input
            type="date"
            value={filters.startDate}
            onChange={(e) => onChangeField("startDate", e.target.value)}
          />
          <span>–</span>
          <input
            type="date"
            value={filters.endDate}
            onChange={(e) => onChangeField("endDate", e.target.value)}
          />
        </div>
      </div>

      <div className="filters-footer">
        <button type="button" onClick={onReset}>
          Clear filters
        </button>
      </div>
    </aside>
  );
}
