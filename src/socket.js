import { io } from 'socket.io-client';
import { backendUrl } from './axiosInstance';

// "undefined" means the URL will be computed from the `window.location` object
// const URL = 'http://localhost:5000';
// const URL='https://dna-backend-7xn3.onrender.com'


export const socket = io(backendUrl,{
    autoConnect:false,
    withCredentials:true
});

    // socket.on("user-count",(count)=>{console.log("coutttttt",count)})
