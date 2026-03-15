import axios from "axios";


//export const backendUrl = import.meta.env.VITE_BACKEND_URL;
export  const backendUrl = "http://localhost:5000";
// export const backendUrl = "https://dna-backend-7xn3.onrender.com";
//export const backendUrl="https://ftjqmmq0-5000.inc1.devtunnels.ms/"
// export const backendUrl="https://dev.dna.mba"


const axiosInstance=axios.create({
    baseURL:backendUrl, 
    withCredentials:true
})

// axiosInstance.interceptors.request.use((config)=>{
//     const token = localStorage.getItem("token");
//     if(token){
//         config.headers.Authorization=`Bearer ${token}`
//     }
//     return config
// },(err)=>Promise.reject(err))


export default axiosInstance;