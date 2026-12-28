import React, { useState } from 'react';



export default function SearchBar() {
  

  return (
 <form>
       <div className="searchbar-container">
         <input className="searchbar-input" type="search" placeholder="Search for..." aria-label="search" />
      <button className="searchbar-button" type="submit">Search...</button>
       </div>
    </form>
  );
}
