import { useEffect, useState } from "react";
import axiosInstance from "../axiosInstance";
import { useLocation, useNavigate } from "react-router-dom";
import "./axiosIntercepter.css"
import { toast } from "react-toastify";

function AxiosInterceptor({children}){
    const[authErr,setAuthErr]=useState(false)
    const[adminErr,setAdminErr]=useState(false)
    const[userErr,setUserErr]=useState(false)
    let errMsg;
    const location=useLocation();
    console.log("locationnnn",location)
    console.log("AxiosInterceptor Mounted");

    const navigate=useNavigate()

        console.log({authErr},((location.pathname==="/login")||(location.pathname==="/admin/login")))
    const isLoginOrRegPage=((location.pathname==="/login")||(location.pathname==="/admin/login"))

    // useEffect(() => {
    const interceptor = axiosInstance.interceptors.response.use(
      (response) => response,
      (error) => {
        console.error("Error in res", error.response);

        if(isLoginOrRegPage){
                  return Promise.reject(error);
        }
        
       toast.error(
            error?.response?.data?.message ||
            "Something Went Wrong! Please try Reloading"
          );
        errMsg=error?.response?.data?.message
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

    function handleClick(){
        if(userErr){
            navigate("/admin")
        }
        else if(adminErr){
            navigate("/login")
        }
        else {
            if(location.pathname.includes("admin")){
                navigate("/admin")
            }
            else{
                navigate("/login")
            }
        }
        setAuthErr(false)
        setAdminErr(false)
        setUserErr(false)
    }

    return(
        <>
            {
              authErr&&((location.pathname!=="/login")&&(location.pathname!=="/admin/login"))&&(  
                <div className="unauth-div">
                    <div className="unauth-popup">
                        <p>You are Unauthorised please login</p>
                        {errMsg==="Session Expired"&&<p>{errMsg}</p>}
                        <button onClick={()=>handleClick()}>OK</button>
                    </div>
                </div>
                )
            }
            {
              adminErr&&(  
                <div className="unauth-div">
                    <div className="unauth-popup">
                        <p>You are Not an admin! Please login as user</p>
                        <button onClick={()=>handleClick()}>OK</button>
                    </div>
                </div>
                )
            }
            {
              userErr&&(  
                <div className="unauth-div">
                    <div className="unauth-popup">
                        <p>You are Not an User! Please login as admin</p>
                        <button onClick={()=>handleClick()}>OK</button>
                    </div>
                </div>
                )
            }
            {children}
        </>
    )
}

export default AxiosInterceptor