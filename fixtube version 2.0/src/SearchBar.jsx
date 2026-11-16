import React, { useRef } from 'react';
import Draggable from 'react-draggable'; /*hier instaliere ich die react bibliothek und impotiere ich das*/

export default function SearchBar() {
  const nodeRef = useRef(null) /*nodeRef ist der name, useRef ist ein react hook, null bedeutet dass die searchbar sich nicht bewegt*/
  return (
    /*hier verbinde ich die die draggable damit ich es schieben kann*/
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