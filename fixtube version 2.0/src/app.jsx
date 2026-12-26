import { useState } from 'react';
import './index.css';
import './searchbar/Searchbar.css';
import './sidebar/sideBar.css';
import './login/login.css';
import './mobile/mobile.css'
import './mobile/tablet/tablet.css'
import './top button/top button.css'
import SearchBar from './searchbar/SearchBar.jsx';
import SideBar from './sidebar/sidebar.jsx';
import Popup from './popup/popup.jsx';
import logo from './assets/logo/logo.png';
import Topbutton from './top button/top button.jsx';
import Slider from './image slider/image slider.jsx'
import Categories from './categories/category.jsx';
import menuIcon from './assets/logo/icon ordner/menu icon.png';

 const isTV = /TV|SmartTV|BrowseHere|Tizen|Web0S|BRAVIA|AFT|HbbTV/i.test(navigator.userAgent);
    if (isTV) {
      document.documentElement.classList.add('tv-mode');
    }
export default function App() {
const [isOpen, setIsOpen] = useState(false);
  return (
    <main>
     
    <img src={logo} className="logo" alt="FixTube Logo" />

    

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
