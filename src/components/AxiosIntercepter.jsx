import { useEffect, useState } from "react";
import axiosInstance from "../axiosInstance";
import { useLocation, useNavigate } from "react-router-dom";
import "./axiosIntercepter.css"
import { toast } from "react-toastify";
import AuthWarning from "../reusableComponents/AuthWarningPopUp";
import { useAppNavigate } from "../helpers/navigateHelper";

function AxiosInterceptor({ children }) {
  const [authErr, setAuthErr] = useState(false)
  const [authorizeErr, setAuthorizeErr] = useState(false)
  const [userErr, setUserErr] = useState(false)
  let errMsg;
  const location = useLocation();
  console.log("locationnnn", location)
  console.log("AxiosInterceptor Mounted");

  const navigate = useAppNavigate()

  console.log({ authErr }, ((location.pathname === "/login") || (location.pathname === "/admin/login") || (location.pathname === "/register")))
  const isLoginOrRegPage = ((location.pathname === "/login") || (location.pathname === "/admin/login")|| (location.pathname === "/register"))

  // useEffect(() => {
  const interceptor = axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
      console.error("Error in res", error.response,{isLoginOrRegPage});
      
      if (isLoginOrRegPage) {
        return Promise.reject(error);
      }

      // toast.error(
      //   error?.response?.data?.message ||
      //   "Something Went Wrong! Please try Reloading"
      // );
      errMsg = error?.response?.data?.message

      if (
        error.response &&
        error.response.status === 401 && error.response.data.message === "You Are Not Authenticated"

      ) {
        return Promise.reject(error);
      }

      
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
        error.response.data.message === "You Not Authorised To Login Here."
      ) {
        setAuthorizeErr(true);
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
    // return () => {
    //   axiosInstance.interceptors.response.eject(interceptor);
    // };
  // }, []);

  function handleClick() {
    if (userErr) {
      navigate("/admin")
    }
    else if (authorizeErr) {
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
    setAuthorizeErr(false)
    setUserErr(false)
  }

  return (
    <>
      {
        authErr && ((location.pathname !== "/login") && (location.pathname !== "/admin/login")) && (
          <AuthWarning errWarning={"You Are Unauthorized! Please Login To Continue"} errMsg={errMsg} handleClick={handleClick}/>
        )
      }
      {/* {
        authorizeErr && (
          <AuthWarning errWarning={"You Are Unauthorized!"} errMsg={errMsg} handleClick={handleClick}/>
        )
      } */}
      {
        userErr && (
          <AuthWarning errWarning={"You are Not an User! Please login as admin"} errMsg={errMsg} handleClick={handleClick}/>
        )
      }
      {children}
    </>
  )
}

export default AxiosInterceptor