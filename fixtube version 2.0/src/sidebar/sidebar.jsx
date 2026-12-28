import React from 'react';
import SearchBar from '../searchbar/SearchBar.jsx';
import '../searchbar/Searchbar.css';
import ArchiveSearchResults from '../searchbar/ArchiveSearchResults.jsx';


function Sidebar(props) {
  const { isOpen} = props

  if (!isOpen) return null;
  return (
   <div className='Sidebar-container'>
    <ul>
      <li>
        <SearchBar />
        <ArchiveSearchResults />
      </li>
    </ul>
   </div>
  );
}
export default Sidebar;

