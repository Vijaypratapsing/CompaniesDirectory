import React from "react";

const FilterBar = ({ search, setSearch, industry, setIndustry, industries }) => {
  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="Search by company name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={industry} onChange={(e) => setIndustry(e.target.value)}>
        <option value="">All Industries</option>
        {industries.map((ind) => (
          <option key={ind} value={ind}>
            {ind}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FilterBar;
