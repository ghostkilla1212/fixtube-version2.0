import React from 'react';
import './sideBar.css';

function Sidebar(props) {
  const { isOpen} = props

  if (!isOpen) return null;
  return (
   <div className='Sidebar-container'>
    <ul>
      <li>
        <a href=''>Home</a>
        <a href=''>help center</a>
        <a href=''>log in</a>
        <a href=''>fixtube premium</a>

        <h1 className='sidebar-heading-subtitle'>about us</h1>
        <p className='sidebar-heading-subtitle'>
          Hey, we're Fixtube, and we're a community project.
If you'd like to help develop this project, message us on Telegram at Fixtube.
        </p>
      </li>
    </ul>
   </div>
  );
}

export default Sidebar;

