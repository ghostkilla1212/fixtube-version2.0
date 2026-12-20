import { useState } from 'react';
import './legalNotice.css';
import legalNoticeIcon from '/src/assets/logo/icon ordner/gavel.png';

export default function LegalNoticeMenu() {
  const [isOpen, setIsOpen] = useState(false);

  

  return (
    <div className="legal-notice-menu">
      <button className="legal-notice-btn" onClick={() => setIsOpen(!isOpen)}>
        <img src={legalNoticeIcon} alt="Legal Notice" />
        <span>Legal Notice</span>
      </button>

      {isOpen && (
        <div className="legal-notice-popup">
          <div className="legal-notice-logo">
            <img src={legalNoticeIcon} alt="" />
            <span>Fixtube Legal Notice</span>
          </div>
          <p className='legal-text'>
         Legal Notice Regarding Content:
        This platform does not host any video files itself or store them on its own servers. All silent films provided are embedded or streamed directly via the public infrastructure of the Internet Archive (archive.org). Responsibility for the respective content and its licensing status lies with the respective uploaders or the Internet Archive.
          </p>


          <h1 className='legal-heading'>Note</h1>

          <p className='legal-text'>
     Note on the Project, Hosting, and Copyright
This website is purely a hobbyist and fan project dedicated to preserving and making historic film classics accessible. The platform is operated without any commercial interests—we do not display any advertisements and do not generate any revenue from the content provided.
          </p>
        </div>
      )}
    </div>
  );
}