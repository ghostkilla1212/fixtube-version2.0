import { useState, useEffect} from 'react';  // 1. useState hier dazuholen
import './index.css';
import './Searchbar.css';
import './sideBar.css';
import './login.css';
import './mobile.css'
import './top button.css'
import './LanguageMenu.css'
import SearchBar from './SearchBar.jsx';
import SideBar from './sidebar.jsx';
import logo from '/src/assets/logo/logo.png';

import React, { useRef } from 'react';
import Draggable from 'react-draggable'; /*hier instaliere ich die react bibliothek und impotiere ich das*/


import Topbutton from './top button.jsx';
import LanguageMenu from './LanguageMenu.jsx';





export default function App() {
const [isOpen, setIsOpen] = useState(false);
const nodeRef = useRef(null) /*nodeRef ist der name, useRef ist ein react hook, null bedeutet dass die searchbar sich nicht bewegt*/


const [color, setColor] = useState("black")
const click = color => {
  setColor(color)
}

useEffect(() => {
  document.body.style.backgroundColor = color
})
  return (
    <main>
      <Draggable nodeRef={nodeRef}>
      <img ref={nodeRef} src={logo} className="logo" alt="FixTube Logo" />
      </Draggable>

    
   <button className='btn-color' onClick={() => click("gray")}>Change the background</button>

   <LanguageMenu />
<Topbutton />
      <SearchBar />
      <SideBar isOpen={isOpen} />
       <button  className='Sidebar-container-btn' onClick={() => setIsOpen(!isOpen)}>
        <img className='sidebar-container-btn' src='/src/assets/logo/icon ordner/menu icon.png'></img>
       </button>
    </main>
  );
}
