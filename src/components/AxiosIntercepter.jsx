import { useEffect, useState } from "react";
import axiosInstance from "../axiosInstance";
import { useLocation, useNavigate } from "react-router-dom";
import "./axiosIntercepter.css"
import { toast } from "react-toastify";

function AxiosInterceptor({ children }) {
  const [authErr, setAuthErr] = useState(false)
  const [adminErr, setAdminErr] = useState(false)
  const [userErr, setUserErr] = useState(false)
  let errMsg;
  const location = useLocation();
  console.log("locationnnn", location)
  console.log("AxiosInterceptor Mounted");

  const navigate = useNavigate()

  console.log({ authErr }, ((location.pathname === "/login") || (location.pathname === "/admin/login")))
  const isLoginOrRegPage = ((location.pathname === "/login") || (location.pathname === "/admin/login"))

  // useEffect(() => {
  const interceptor = axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
      console.error("Error in res", error.response);

      if (isLoginOrRegPage) {
        return Promise.reject(error);
      }

      toast.error(
        error?.response?.data?.message ||
        "Something Went Wrong! Please try Reloading"
      );
      errMsg = error?.response?.data?.message
      if (
        error.response &&
        error.response.status === 401
      ) {
        setAuthErr(true);
      }

      if (
        error.response &&
        error.response.status === 403 &&
        error.response.data.message === "Invalid Token"
      ) {
        setAuthErr(true);
      }

      if (
        error.response &&
        error.response.status === 404 &&
        error.response.data.message === "Admin not found."
      ) {
        setAdminErr(true);
      }

      if (
        error.response &&
        error.response.status === 404 &&
        error.response.data.message === "User not found."
      ) {
        setUserErr(true);
      }

      return Promise.reject(error);
    }
  );
  //   return () => {
  //     axiosInstance.interceptors.response.eject(interceptor);
  //   };
  // }, []);

  function handleClick() {
    if (userErr) {
      navigate("/admin")
    }
    else if (adminErr) {
      navigate("/login")
    }
    else {
      if (location.pathname.includes("admin")) {
        navigate("/admin")
      }
      else {
        navigate("/login")
      }
    }
    setAuthErr(false)
    setAdminErr(false)
    setUserErr(false)
  }

  return (
    <>
      {
        authErr && ((location.pathname !== "/login") && (location.pathname !== "/admin/login")) && (
          <div className="unauth-div">
            <div className="unauth-popup">
              {/* Replace your existing .unauth-icon div with this */}
              <div className="unauth-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  {/* Exclamation triangle */}
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" className="lock-body" />
                  {/* Exclamation stem */}
                  <line x1="12" y1="9" x2="12" y2="13" className="lock-shackle" strokeLinecap="round" />
                  {/* Exclamation dot */}
                  <circle cx="12" cy="17" r="0.5" fill="currentColor" />
                  {/* Crack lines - animated */}
                  <line x1="6" y1="15" x2="4.5" y2="13.5" className="crack crack-1" strokeWidth="1.2" strokeLinecap="round" />
                  <line x1="18" y1="15" x2="19.5" y2="13.5" className="crack crack-2" strokeWidth="1.2" strokeLinecap="round" />
                  <line x1="12" y1="21" x2="11" y2="22.5" className="crack crack-3" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </div>
              <div className="unauth-content">
                <h2 className="unauth-title">You are unauthorised. Please login to continue.</h2>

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
      {
        adminErr && (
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
                <p className="unauth-message">You are unauthorised. Please login to continue.</p>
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
      {
        userErr && (
          <div className="unauth-div">
            <div className="unauth-popup">
              <p>You are Not an User! Please login as admin</p>
              <button onClick={() => handleClick()}>OK</button>
            </div>
          </div>
        )
      }
      {children}
    </>
  )
}

export default AxiosInterceptor