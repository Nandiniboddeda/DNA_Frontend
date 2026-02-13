// import { useEffect, useState } from "react";
// import axiosInstance from "../axiosInstance";
// import { toast } from "react-toastify";



// export function useCreateEvent(body){
//     axiosInstance.post("/api/createEvent",body)
//     .then((res)=>{
//         console.log("Event Created Succesfully",res.data)
//         toast.success("Event Created Successfully")
//     })
//     .catch((err)=>{
//         toast.error("Failed To Create Event")
//         console.log("Failed to create Event",err)
//     })
    
// }




// export function useFetchEvents(){

//     const[eventsData,setEventsData]=useState([])
//     const[isLoading,setIsLoading]=useState(false)
//     const[err,setErr]=useState("")
//     useEffect(()=>{
//         async function fetch(){try{
//             setIsLoading(true)
//             const repsonse=await axiosInstance.get("/api/getEvents")
//             setEventsData(repsonse.data.data)

//         }
//         catch(err){
//             console.log("Error in etching events",err)
//             setErr(err)
//         }
//         finally{
//             setIsLoading(false)
//         }}
//         fetch()

//     },[])
//     console.log("eventsData in fetchEvents",eventsData)
//     return {eventsData,err,isLoading}
// }


// export function useDeleteEvent(eventId){
//     axiosInstance.delete(`api/deleteEvent/${eventId}`)
//     .then((res)=>{
//         console.log("Event Deleted Succesfully",res.data)
//         toast.success("Event Deleted Successfully")
//     })
//     .catch((err)=>{
//         toast.error("Failed To Delete the Event")
//         console.log("Failed to Delete the Event",err)
//     })
// }



// export function useUpdateEvent(eventId,body){
//     axiosInstance.put(`api/updateEvent/${eventId}`,body)
//     .then((res)=>{
//         console.log("Event Updated Succesfully",res.data)
//         toast.success("Event Updated Successfully")
//     })
//     .catch((err)=>{
//         toast.error("Failed To update the Event")
//         console.log("Failed to update the Event",err)
//     })
// }