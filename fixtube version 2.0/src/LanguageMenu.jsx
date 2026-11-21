import React, { useState } from 'react';
import './LanguageMenu.css'


export default function LanguageMenu() {
      return (
        <button className='lang-btn' onClick={() => setIsOpen(true)}>
          <img src='/src/assets/logo/icon ordner/ubersetzen.png' alt='icon' />
          <span>language</span>
        </button>
  );
}