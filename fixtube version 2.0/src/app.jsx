import { useState, useEffect} from 'react';  // 1. useState hier dazuholen
import './index.css';
import './searchbar/Searchbar.css';
import './sidebar/sideBar.css';
import './login/login.css';
import './mobile/mobile.css'
import './top button/top button.css'
import SearchBar from './searchbar/SearchBar.jsx';
import SideBar from './sidebar/sidebar.jsx';
import Popup from './popup/popup.jsx';
import logo from './assets/logo/logo.png';
import Topbutton from './top button/top button.jsx';
import Slider from './image slider/image slider.jsx'
import Categories from './categories/categories.jsx'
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
<Categories />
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
