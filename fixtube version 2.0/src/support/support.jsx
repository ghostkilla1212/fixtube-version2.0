import { useState } from 'react';
import './supportMenu.css';
import supportIcon from '../assets/logo/icon ordner/customer-support.png';

export default function SupportMenu() {
  const [isOpen, setIsOpen] = useState(false);

  function supportButtonClick() {
    alert('Your problem has been submitted');
  }

  return (
    <div className="support-menu">
      <button className="support-btn" onClick={() => setIsOpen(!isOpen)}>
        <img src={supportIcon} alt="Support" />
        <span>Support</span>
      </button>

      {isOpen && (
        <div className="support-popup">
          <div className="support-logo">
            <img src={supportIcon} alt="" />
            <span>Fixtube Support 247 online</span>
          </div>
          <textarea placeholder="Submit your problem" />
          <button className="btn-support" onClick={supportButtonClick}>
            Send
          </button>
        </div>
      )}
    </div>
  );
}
