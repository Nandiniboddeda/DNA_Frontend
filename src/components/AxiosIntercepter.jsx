import { useState } from "react";
import axiosInstance from "../axiosInstance";
import { useNavigate } from "react-router-dom";
import "./axiosIntercepter.css"

function AxiosInterceptor({children}){
    const[err,setErr]=useState(false)
    const navigate=useNavigate()

    axiosInstance.interceptors.response.use(
        (response) => response,
        (error) => {
            console.error("Unauthorized access. Redirecting to login.", error);
            if (error.response && error.response.status === 401) {
                console.error("Unauthorized access. Redirecting to login.");
                // navigate("/landing")
                setErr(true)
            }
            return Promise.reject(error);
        }
    )

    function handleClick(){
        navigate("/landing")
        setErr(false)
    }

    return(
        <>
            {
              err&&(  
                <div className="unauth-div">
                    <div className="unauth-popup">
                        <p>You are Unauthorised please login</p>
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