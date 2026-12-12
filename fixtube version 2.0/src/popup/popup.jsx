import './Popup.css'
import React, { useState } from 'react';
import popupLogo from '../assets/logo/logo.png';

export default function Popup() {
  const [isOpen, setIsOpen] = useState(true);
  
  return (
    <div>
      {isOpen && (
        <dialog open className="main-popup">
          <header className="popup-header">
            <img src={popupLogo} alt="FixTube Logo"/>
          </header>

        <div className="popup-content">
          <h1>Welcome to Fixtube</h1>
          <p>Enjoy videos that you like and unwind</p>
          <p>Have fun 😂</p>
        </div>

<div className="popup-buttons">
<button  className="google-button">
  <a href="https://www.google.com/">
    Back
  </a>
</button>
    <button onClick={() => setIsOpen(false)} className="continue-button">
      continue
    </button>
</div>
    </dialog>
     )}
    </div>
  )
}
  

  




    
  
  

  

