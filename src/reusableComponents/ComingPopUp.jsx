import './ComingPopUp.css';
import { X } from 'lucide-react';

function ComingPopUp({ handleClosePopup }) {
    return (
        <div className="popup-overlay" onClick={handleClosePopup}>
            <div className="popup-content" onClick={(e) => e.stopPropagation()}>
              {handleClosePopup&&<button className="close-button" onClick={handleClosePopup}>
                <X size={20} />
              </button>}
              <h2>Coming Soon</h2>
              <p>This feature is under development and will be available soon!</p>
            </div>
          </div>
    )
}

export default ComingPopUp