import { useState } from 'react'; // 1. useState hier dazuholen
import './index.css';
import './Searchbar.css';
import './sideBar.css';
import './login.css';
import SearchBar from './SearchBar.jsx';
import SideBar from './sidebar.jsx';
import Login from './login.jsx';


import logo from './assets/logo/fixtube logo.png';







export default function App() {
const [isOpen, setIsOpen] = useState(false);

  return (
    <main>
    <img src={logo} className="logo" alt="FixTube Logo" />
    

      <SearchBar />
      <Login />
      <SideBar isOpen={isOpen} />
       <button  className='Sidebar-container-btn' onClick={() => setIsOpen(!isOpen)}>
        <img className='sidebar-container-btn' src='/src/assets/logo/icon ordner/menus.png'></img>
       </button>
    </main>
  );
}
