import { useState } from 'react';
import './src/index.css';
import logo from './src/assets/logo/fixtube logo.png';

export default function App() {
  const [count, setCount] = useState(0);

function Header() {
  return (
    <header>
         <img src={logo} className="logo" alt="FixTube Logo" />
    </header>
);
}
}

