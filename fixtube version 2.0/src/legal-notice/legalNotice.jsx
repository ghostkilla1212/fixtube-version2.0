import { useState } from 'react';
import { createPortal } from 'react-dom';
import './legalNotice.css';

export default function LegalNoticeMenu() {
  const [isOpen, setIsOpen] = useState(false);

  

  return (
    <div className="legal-notice-menu">
      <button
        className="legal-notice-btn Sidebar-container-btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        Legal Notice
      </button>

      {isOpen && createPortal(
        <div className="legal-notice-popup" role="dialog" aria-modal="true" aria-label="Fixtube Legal Notice">
          <div className="legal-notice-logo">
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
        </div>,
        document.body
      )}
    </div>
  );
}