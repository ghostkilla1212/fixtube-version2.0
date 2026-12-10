import { useState, useEffect} from 'react';  // 1. useState hier dazuholen
import './index.css';
import './Searchbar.css';
import './sideBar.css';
import './login.css';
import './mobile.css'
import './top button.css'
import SearchBar from './SearchBar.jsx';
import SideBar from './sidebar.jsx';
import Popup from './popup.jsx';
import logo from '/src/assets/logo/logo.png';

import React from 'react';


import Topbutton from './top button.jsx';
import Slider from './image slider.jsx'
import menuIcon from './assets/logo/icon ordner/menu icon.png';






export default function App() {
const [isOpen, setIsOpen] = useState(false);
const [color, setColor] = useState("black")
const click = color => {
  setColor(color)
}

useEffect(() => {
  document.body.style.backgroundColor = color
})
  return (
    <main>
      <img src={logo} className="logo" alt="FixTube Logo" />

    
   <button className='btn-color' onClick={() => click("gray")}>Change the background</button>

<Popup />
  <Slider/>
<Topbutton />
      <SearchBar />
      <SideBar isOpen={isOpen} />
       <button  className='Sidebar-container-btn' onClick={() => setIsOpen(!isOpen)}>
        <img className='sidebar-container-btn' src={menuIcon}></img>
       </button>
    </main>
  );
}
