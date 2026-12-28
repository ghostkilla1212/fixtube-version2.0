import { useState } from 'react';
import './index.css';
import './sidebar/sideBar.css';
import './mobile/mobile.css'
import './mobile/tablet/tablet.css'
import './top button/top button.css'
import SideBar from './sidebar/sidebar.jsx';
import LegalNoticeMenu from './legal-notice/legalNotice.jsx';
import Popup from './popup/popup.jsx';
import logo from './assets/logo/logo.png';
import searchIcon from './assets/logo/icon ordner/search.png';
import Topbutton from './top button/top button.jsx';
import Slider from './image slider/image slider.jsx'
import Categories from './categories/category.jsx';

export default function App() {
const [isOpen, setIsOpen] = useState(false);
  return (
    <main>
     
    <img src={logo} className="logo" alt="FixTube Logo" />

    

<Popup />
<Categories />
  <Slider/>
<Topbutton />
      
<SideBar isOpen={isOpen} />
      <div className='sidebar-buttons'>
       <button
         className='Sidebar-container-btn'
         onClick={() => setIsOpen(!isOpen)}
       >
         <img src={searchIcon} className='search-btn'/>
       </button>

      <LegalNoticeMenu></LegalNoticeMenu>

     <button className='index-btn'
     onClick={() => {
      document.getElementById('top10')?.scrollIntoView({behavior: 'smooth' });
     }}
     >

      Top 10
      </button>
      </div>

      
    </main>
  );
}
