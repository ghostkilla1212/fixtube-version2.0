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
import Topbutton from './top button/top button.jsx';
import Slider from './image slider/image slider.jsx'
import Categories from './categories/category.jsx';
import './mobile/tv/tv.css';

const TV_BROWSER_PATTERN = /smart[- ]?tv|tizen|webos|web0s|hbbtv|netcast|viera|bravia|google ?tv|android ?tv|aft[a-z0-9]+|roku|apple ?tv/i;

if (typeof document !== 'undefined' && typeof navigator !== 'undefined') {
  const tvModeRequested = typeof window !== 'undefined' && /[?&]tv=1(?:&|$)/.test(window.location.search);
  if (TV_BROWSER_PATTERN.test(navigator.userAgent) || tvModeRequested) {
    document.documentElement.classList.add('tv-device');
  } else {
    document.documentElement.classList.remove('tv-device');
  }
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
      
<SideBar isOpen={isOpen} />
      <div className='sidebar-buttons'>
       <button
         className='Sidebar-container-btn'
         onClick={() => setIsOpen(!isOpen)}
       >
         My Fixtube
       </button>

      <LegalNoticeMenu></LegalNoticeMenu>
      </div>
    </main>
  );
}
