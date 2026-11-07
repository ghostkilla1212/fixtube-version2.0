import './index.css';
import './Searchbar.css';
import './sideBar.css';
import SearchBar from './SearchBar.jsx';
import SideBar from './sidebar.jsx';
import logo from './assets/logo/fixtube logo.png';





export default function App() {
  return (
    <main>
  <img src={logo} className="logo" alt="FixTube Logo" />

 

      <SearchBar />
      <SideBar />
    </main>
  );
}
