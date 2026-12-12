import React from 'react';
import Login from '../login/login.jsx';
import SupportMenu from '../assets/support/support.jsx'


function Sidebar(props) {
  const { isOpen} = props

  if (!isOpen) return null;
  return (
   <div className='Sidebar-container'>
    <ul>
      <li>
        <a href='https://github.com/ghostkilla1212/fixtube-version2.0'>Home</a>
        <a href='https://github.com/ghostkilla1212/fixtube-version2.0'>fixtube premium</a>


         <Login />
         <SupportMenu />
      </li>
    </ul>
   </div>
  );
}
export default Sidebar;

