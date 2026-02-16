import axiosInstance from "../axiosInstance";
import { toast } from "react-toastify";



export async function createEvent(body){
    try{
        
        const res=await axiosInstance.post("/api/admin/createEvent",body,
        { headers: {
          "Content-Type": "multipart/form-data",
        },})
    
        console.log("Event Created Succesfully",res.data)
        toast.success("Event Created Successfully")
    }
    catch{
        toast.error("Failed To Create Event")
        console.log("Failed to create Event",err)
    }
    
}

export async function fetchEvents(){
        try{
            const response=await axiosInstance.get("/api/admin/getEvents")
            return response.data
        }
        catch(err){
            console.log("Error in etching events",err)
            return err
        }
}


export async function deleteEvent(eventId){
    try{
        const res=await axiosInstance.delete(`/api/admin/deleteEvent/${eventId}`)
    
        console.log("Event Deleted Succesfully",res.data)
        toast.success("Event Deleted Successfully")
  }
    catch{
        toast.error("Failed To Delete the Event")
        console.log("Failed to Delete the Event",err)
    }
}



export async function updateEvent(eventId,body){
    console.log("id",eventId,{body})
    try {
    const res = await axiosInstance.put(`/api/admin/updateEvent/${eventId}`, body,{
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
    console.log("Event Updated Successfully", res.data);
    toast.success("Event Updated Successfully");    
  } catch (err) {
    toast.error("Failed To update the Event");
    console.log("Failed to update the Event", err);
  }
}


export async function getAllEvents(){
    try{
        const res=await axiosInstance.get("/api/user/getAllEvents")
        return res.data
    }
    catch(err){
        toast.err("Failed to fetch Events")
        console.log("Falied to fetch Events",err.message)
    }
}

//get all users route in user dashboard
export async function getAllUsersInUserDashboard(){
    try {
        const res = await axiosInstance.get("/api/user/userscount");
        return res.data
    } catch (error) {
        toast.error("Failed to fetch users data");
        console.log("Failed to fetch users data", error);
    }
}

//delete the user in admin  route call
export async function deleteUserInAdmin (userId) {
    try {
        const res = await axiosInstance.delete(`/api/admin/deleteUser/${userId}`)

        console.log("User delete successfully", res.data);
        toast.success("User deleted successfully...");
    } catch (error) {
        console.log("Failed to delete user", error);
        toast.error("Failed to delete user");
    }
}

//get all users in admin dashboard route call
export async function getAllUsers(){
    try {
        const res = await axiosInstance.get(`/api/admin/users`)
        return res.data
    } catch (error) {
        console.log("Failed to fetch users data", error);
        toast.error("Failed to fetch users data");
    }
}

//admin can block the user route call
export async function blockUserInAdmin(userId){
    try {
        const res = await axiosInstance.put(`/api/admin/blockUser/${userId}`)
        console.log("User blocked successfully", res.data);

        const updatedStatus = res.data.status;

        if(updatedStatus === "blocked"){
            toast.success("User blocked successfully...");
        }
        else{
            toast.success("User unblocked successfully...");
        }
    } catch (error) {
        console.log("Failed to block user", error);
        toast.error("Failed to block user");
    }
}