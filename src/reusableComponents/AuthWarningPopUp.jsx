import "./AuthWarningPopUp.css"

function AuthWarning({errWarning,errMsg,handleClick}){


    return(
        <div className="unauth-div">
            <div className="unauth-popup">
              <div className="unauth-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
              <div className="unauth-content">
                <h2 className="unauth-title">Access Denied</h2>
                <p className="unauth-message">{errWarning}</p>
                {errMsg === "Session Expired" && (
                  <span className="unauth-badge">{errMsg}</span>
                )}
              </div>
              <button className="unauth-btn" onClick={() => handleClick()}>
                <span>Go to Login</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
    )
}


export default AuthWarning;