import './src/index.css'
import SearchBar from '/SearchBar.jsx';
import logo from './src/assets/logo/fixtube logo.png';

export default function App() {
  return (
    <header>
      <img src={logo} className="logo" alt="FixTube Logo" />

<SearchBar />
    </header>
  );
}

