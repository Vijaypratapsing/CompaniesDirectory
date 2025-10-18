import React, { useState, useEffect } from "react";
import CompanyCard from "./components/CompanyCard";
import FilterBar from "./components/FilterBar";
import companiesData from "./data/companies.json";
import "./App.css";

const App = () => {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState("");
  const [industry, setIndustry] = useState("");

  useEffect(() => {
    setCompanies(companiesData);
  }, []);

  const industries = [...new Set(companiesData.map((c) => c.industry))];

  const filteredCompanies = companies.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());
    const matchesIndustry = industry ? c.industry === industry : true;
    return matchesSearch && matchesIndustry;
  });

  return (
    <div className="app-container">
      <h1>Companies Directory</h1>
      <FilterBar
        search={search}
        setSearch={setSearch}
        industry={industry}
        setIndustry={setIndustry}
        industries={industries}
      />
      <div className="company-list">
        {filteredCompanies.map((c) => (
          <CompanyCard key={c.id} company={c} />
        ))}
        {filteredCompanies.length === 0 && <p>No companies found.</p>}
      </div>
    </div>
  );
};

export default App;
