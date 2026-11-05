import { useState } from 'react';
import './src/index.css';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <main>
     <img src="./src/assets/logo/fixtube logo.png" alt="FixTube Logo" />
    </main>
  );
}
