import { useState } from 'react'; // 1. useState hier dazuholen
import './index.css';
import './Searchbar.css';
import './sideBar.css';
import './login.css';
import './mobile.css'
import SearchBar from './SearchBar.jsx';
import SideBar from './sidebar.jsx';
import logo from '/src/assets/logo/fixtube logo version 2.0.jpeg';





export default function App() {
const [isOpen, setIsOpen] = useState(false);

  return (
    <main>
    <img src={logo} className="logo" alt="FixTube Logo" />


    

      <SearchBar />
      <SideBar isOpen={isOpen} />
       <button  className='Sidebar-container-btn' onClick={() => setIsOpen(!isOpen)}>
        <img className='sidebar-container-btn' src='/src/assets/logo/icon ordner/menu icon.png'></img>
       </button>
    </main>
  );
}
