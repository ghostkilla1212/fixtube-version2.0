import React, { useState } from 'react';
import './LanguageMenu.css'


export default function LanguageMenu() {
  const [isOpen, setIsOpen] = useState(false);
      return (
        <button className='lang-btn' onClick={() => setIsOpen(!isOpen)}>
          <img src='/src/assets/logo/icon ordner/ubersetzen.png' alt='icon' />
          <span>language</span>
        </button>
       
    
  ); 
}