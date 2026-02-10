import { useEffect, useState } from "react";
import axiosInstance from "../axiosInstance";


 function useFetchEvents(){

    const[eventsData,setEventsData]=useState([])
    const[isLoading,setIsLoading]=useState(false)
    const[err,setErr]=useState("")
    useEffect(()=>{
        async function fetch(){try{
            setIsLoading(true)
            const repsonse=await axiosInstance.get("/api/getEvents")
            setEventsData(repsonse.data.data)

        }
        catch(err){
            console.log("Error in etching events",err)
            setErr(err)
        }
        finally{
            setIsLoading(false)
        }}
        fetch()

    },[])
    console.log("eventsData in fetchEvents",eventsData)
    return {eventsData,err,isLoading}
}

export default useFetchEvents