import { useEffect, useState } from "react";
import axiosInstance from "../axiosInstance";
import { useNavigate } from "react-router-dom";
import "./axiosIntercepter.css"
import { toast } from "react-toastify";

function AxiosInterceptor({children}){
    const[authErr,setAuthErr]=useState(false)
    const[adminErr,setAdminErr]=useState(false)
    const[userErr,setUserErr]=useState(false)
    const location=window.location
    console.log("locationnonnn",location)

    const navigate=useNavigate()

    useEffect(() => {
    const interceptor = axiosInstance.interceptors.response.use(
      (response) => response,
      (error) => {
        console.error("Error in res", error.response);

        toast.error(
          error?.response?.data?.message ||
            "Something Went Wrong! Please try Reloading"
        );

        if (
          error.response &&
          error.response.status === 401 &&
          error.response.data.message !== "Invalid credentials."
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
    return () => {
      axiosInstance.interceptors.response.eject(interceptor);
    };
  }, []);

    function handleClick(){
        if(userErr){
            navigate("/admin")
        }
        else if(adminErr){
            navigate("/landing")
        }
        else {
            if(location.pathname.includes("admin")){
                navigate("/admin")
            }
            else{
                navigate("/landing")
            }
        }
        setAuthErr(false)
        setAdminErr(false)
        setUserErr(false)
    }
    console.log({authErr})

    return(
        <>
            {
              authErr&&(location.pathname!=="/landing")||(location.pathname!=="/admin/login")&&authErr&&(  
                <div className="unauth-div">
                    <div className="unauth-popup">
                        <p>You are Unauthorised please login</p>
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