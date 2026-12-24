import React, { useState } from 'react';
import SearchResults from './SearchResults.jsx';


export default function SearchBar() {
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);
   

  return (
 <form>
       <div className="searchbar-container">
         <input className="searchbar-input" type="search" placeholder="Search for..." aria-label="search" />
      <button className="searchbar-button" type="submit">Search...</button>
       </div>
    </form>
  );
}