import './index.css';
import './Searchbar.css';
import './SideBar.css';
import SearchBar from './SearchBar.jsx';
import SideBar from './SideBar.jsx';
import logo from './assets/logo/fixtube logo.png';







export default function App() {
  return (
    <header>
      <img src={logo} className="logo" alt="FixTube Logo" />

<SearchBar />
<SideBar />
    </header>
  );
}
