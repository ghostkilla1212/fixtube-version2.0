import React from 'react';
import Login from '../login/login.jsx';
import SupportMenu from '../support/support.jsx'
import homeIcon from '../assets/logo/icon ordner/home.png';
import crownIcon from '../assets/logo/icon ordner/crown.png';
import './text-icon.css';


function Sidebar(props) {
  const { isOpen} = props

  if (!isOpen) return null;
  return (
   <div className='Sidebar-container'>
    <ul>
      <li>
        <button className='text-icon-btn'>
          <img src={homeIcon} alt='home'></img>
           <a href='https://github.com/ghostkilla1212/fixtube-version2.0'>Home</a>
        </button>
       
       <button className='text-icon-btn'>
         <img src={crownIcon} alt='Fixtube premium'></img>
         <a href='https://github.com/ghostkilla1212/fixtube-version2.0'>fixtube premium</a>
       </button>


         <Login />
         <SupportMenu />
      </li>
    </ul>
   </div>
  );
}
export default Sidebar;

