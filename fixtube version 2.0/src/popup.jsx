import './Popup.css'
import React from 'react';

export default function Popup() {
  return (
    <dialog open className="main-popup">
        <header className="popup-header">
          <img src="/src/assets/logo/logo.png" alt="FixTube Logo"/>
        </header>

        <div className="popup-content">

        </div>

       <button className="google-button">Google</button>
       <button className="continue-button">Continue</button>
    </dialog>
  )
}