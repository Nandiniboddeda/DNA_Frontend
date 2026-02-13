import axios from "axios";


// const backendUrl = import.meta.env.VITE_BACKEND_URL;
 const backendUrl = "http://localhost:5000";
// const backendUrl = "https://dna-backend-7xn3.onrender.com";



const axiosInstance=axios.create({
    baseURL:backendUrl,
    // withCredentials:true
})

axiosInstance.interceptors.request.use((config)=>{
    const token = localStorage.getItem("token");
    if(token){
        config.headers.Authorization=`Bearer ${token}`
    }
    return config
},(err)=>Promise.reject(err))


export default axiosInstance;