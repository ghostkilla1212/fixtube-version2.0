import React from 'react';
import Login from './login.jsx';
import LanguageMenu from './LanguageMenu.jsx'


function Sidebar(props) {
  const { isOpen} = props

  if (!isOpen) return null;
  return (
   <div className='Sidebar-container'>
    <ul>
      <li>
        <a href=''>Home</a>
        <a href=''>help center</a>
        <a href=''>fixtube premium</a>


         <Login />
         <LanguageMenu />
      </li>
    </ul>
   </div>
  );
}
export default Sidebar;

