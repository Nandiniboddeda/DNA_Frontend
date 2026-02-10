import axiosInstance from "../axiosInstance";

export function createEvent(body){

    axiosInstance.post("/api/createEvent",body)
    .then((res)=>console.log("Event Created Succesfully",res.data))
    .catch((err)=>console.log("Failed to create Event",err))
    
    
}