import React, { useRef } from 'react';
import Draggable from 'react-draggable';

export default function SearchBar() {
  const nodeRef = useRef(null)
  return (
  <Draggable nodeRef={nodeRef}>
 <form ref={nodeRef}>
       <div className="searchbar-container">
         <input className="searchbar-input" type="search" placeholder="Search for..." aria-label="search" />
      <button className="searchbar-button" type="submit">Search...</button>
       </div>
    </form>
  </Draggable>
  );
}