import { useState } from "react";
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

    axiosInstance.interceptors.response.use(
        (response) => response,
        (error) => {
            console.error("Error in res", error.response);
            
            toast.error(error?.response?.data?.message||"Something Went Wrong! Please try Reloading")
            
            if (error.response && error.response.status === 401&& error.response.data.message!=="Invalid credentials") {
                console.error("Unauthorized access. Redirecting to login.");
                // navigate("/landing")
                setAuthErr(true)
            }
            if (error.response && error.response.status === 403&& error.response.data.message==="Invalid Token") {
                console.error("Unauthorized access. Redirecting to login.");
                // navigate("/landing")
                setAuthErr(true)
            }
            if(error.response && error.response.status === 404 && error.response.data.message==="Admin not found."){
                console.error("Admin Not Found. Redirecting to login.");
                // navigate("/landing")
                setAdminErr(true)
            }
            if(error.response && error.response.status === 404 && error.response.data.message==="User not found."){
                console.error("User Not Found. Redirecting to login.");
                // navigate("/landing")
                setUserErr(true)
            }
            
            return Promise.reject(error);
        }
    )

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

    return(
        <>
            {
              (location.pathname!=="/landing")||(location.pathname!=="/admin/login")&&authErr&&(  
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