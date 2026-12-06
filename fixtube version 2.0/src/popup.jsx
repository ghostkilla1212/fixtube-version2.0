import './Popup.css'
import React, { useState } from 'react';

export default function Popup() {
  const [isOpen, setIsOpen] = useState(true);
  
  return (
    <dialog open className="main-popup">
        <header className="popup-header">
          <img src="/src/assets/logo/logo.png" alt="FixTube Logo"/>
        </header>

        <div className="popup-content">
          <h1>Welcome to Fixtube</h1>
          <p>Enjoy videos that you like and unwind</p>
          <p>Have fun 😂</p>
        </div>

<div className="popup-buttons">
<button  className="google-button">
  <a href="https://www.google.com/">
    Google
  </a>
</button>
    <button className="continue-button">Continue</button>
</div>
    </dialog>
  )
}
  

  




    
  
  

  

