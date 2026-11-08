import React from 'react';
import './sideBar.css';

function Sidebar(props) {
  const { isOpen, onClose, children } = props
  return (
   <div className='Sidebar-container'>
    <ul>
      <li>
        <a href=''>Home</a>
        <a href=''>help center</a>
        <a href=''>log in</a>
        <a href=''>fixtube premium</a>
      </li>
    </ul>
   </div>
  );
}

export default Sidebar;

