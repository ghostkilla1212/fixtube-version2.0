import React, { useState } from 'react';
import './supportMenu.css';
import supportIcon from './assets/logo/icon ordner/customer-support.png';


export default function supportMenu() {
  const [isOpen, setIsOpen] = useState(false);
  function supportButtonClick() {
    alert('Your problem has been submitted')
  }
  

      return (
        <div className='support-btn'>
 <button className='support-btn' onClick={() => setIsOpen(!isOpen)}>
          <img src={supportIcon} alt='icon'></img>
          <span>Support</span>
        </button>


        {isOpen && (
          <div className='support-popup'>
           <button className='support-logo'>
           <img src={supportIcon} alt='icon'></img>
           <span>Fixtube Support</span>
           </button>
           <textarea>
             Submit your problem
           </textarea>
           <button className='btn-support' onClick={supportButtonClick}>
            send
           </button>
          </div>
        )}


        </div>
  ); 
}