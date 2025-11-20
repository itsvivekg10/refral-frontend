import React from "react";
import { Search as SearchIcon, ChevronDown } from "lucide-react";
import "./Search.css";

const Search = ({setSearchInput,setSelectedStatus}) => {
  
  return (
    <div className="search-container">
      <div className="search-input">
        <SearchIcon size={20} strokeWidth={1.5} />
        <input type="text" onChange={(e)=>setSearchInput(e.target.value)} placeholder="Search by name or job title..." />
      </div>

      
     <select className="dashboard-select" onChange={(e)=>setSelectedStatus(e.target.value)}>
  <option>All Status</option>
  <option>Pending</option>
  <option>Reviewed</option>
  <option>Hired</option>
</select>

       
      </div>
  
  );
};

export default Search;
