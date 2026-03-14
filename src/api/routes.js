import axiosInstance from "../axiosInstance";
import { toast } from "react-toastify";

import '@knadh/oat/oat.min.css';
import '@knadh/oat/oat.min.js';
// import {ot} from '@knadh/oat'


export async function authCheck(){
    try{
        const res=await axiosInstance.get("/api/user/authCheck");
        console.log("responseeee in authCheck",res)
        return res.data;
    }
    catch(error){
        console.log("Error in authcheck in routes.js",error)
        return error;
    }
}

export async function adminLogin(loginData) {
    try {
        console.log("loginData in adminLogin", loginData)
        const res = await axiosInstance.post("/api/auth/adminLogin", loginData);
        toast.success("Login Successfull")
        return res.data;
    }
    catch (err) {
        toast.error("Error in Login")
        console.log("Error in Login", err)
        return err;
    }
}


export async function signOut(){
    try{
        await axiosInstance.post("/api/auth/signOut")
        
        return;
    }
    catch(error){
        console.log("Error in getHomePageData", error)
        return error;
    }
}

export async function getHomePageData() {
    try {
        const res = await axiosInstance.get("/api/admin/getHomePageData")
        return res.data;
    }
    catch (err) {

        console.log("Error in getHomePageData", err)
        return err;
    }
}

export async function getMemberHomePageData() {
    try {
        const res = await axiosInstance.get("/api/user/homePageData")
        // ot.toast('Home Page Data Fetch SuccessFull', 'All good', { variant: 'success' ,placement: 'top-right'})       
        return res.data;
    }
    catch (err) {

        console.log("Error in getMemberHomePageData", err)
        return err;
    }
}

export async function createEvent(body) {
    try {

        const res = await axiosInstance.post("/api/admin/createEvent", body,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            })

        console.log("Event Created Succesfully", res.data)
        toast.success("Event Created Successfully")
        return res.data;
    }
    catch (err) {
        toast.error("Failed To Create Event")
        console.log("Failed to create Event", err)
        return err;
    }

}

export async function fetchEvents() {
    try {
        const response = await axiosInstance.get("/api/admin/getEvents")
        return response.data
    }
    catch (err) {
        console.log("Error in etching events", err)
        return err
    }
}


export async function deleteEvent(eventId) {
    try {
        const res = await axiosInstance.delete(`/api/admin/deleteEvent/${eventId}`)

        console.log("Event Deleted Succesfully", res.data)
        toast.success("Event Deleted Successfully")
        return res.data
    }
    catch (err) {
        toast.error("Failed To Delete the Event")
        console.log("Failed to Delete the Event", err)
        return err;
    }
}



export async function updateEvent(eventId, body) {
    console.log("id", eventId, { body })
    try {
        const res = await axiosInstance.put(`/api/admin/updateEvent/${eventId}`, body, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });
        console.log("Event Updated Successfully", res.data);
        toast.success("Event Updated Successfully");
        return res.data;
    } catch (err) {
        toast.error("Failed To update the Event");
        console.log("Failed to update the Event", err);
        return err;
    }
}


export async function getAllEvents() {
    try {
        const res = await axiosInstance.get("/api/user/getAllEvents")
        return res.data
    }
    catch(err){
        // toast.err("Failed to fetch Events")
        console.log("Failed to fetch Events",err.message)
        return err
    }
}

export async function registerEvent(body){
    try{
        const res=await axiosInstance.post("/api/user/registerEvent",body)
        toast.success("Event Registration Successfull");
        // ot.toast('', 'Event Registration Successfull', { variant: 'success' ,placement: 'top-right'})       

        return res.data;
    }
    catch(error){
        console.log("Failed to register for Events",error.message)
        return error
    }
}

export async function deRegisterEvent(body){
    try{
        const res=await axiosInstance.delete("/api/user/deletRegisterEvent",body)
        toast.success("Event De Registration Successfull");
        return res.data;
    }
    catch(error){
        console.log("Failed to register for Events",error.message)
        return error
    }
}

//get all users route in user dashboard
export async function getAllUsersInUserDashboard() {
    try {
        const res = await axiosInstance.get("/api/user/userscount");
        return res.data
    } catch (error) {
        toast.error("Failed to fetch users data");
        console.log("Failed to fetch users data", error);
        return error
    }
}

//delete the user in admin  route call
export async function deleteUserInAdmin(userId) {
    try {
        const res = await axiosInstance.delete(`/api/admin/deleteUser/${userId}`)

        console.log("User delete successfully", res.data);
        toast.success("User deleted successfully...");
        return res.data
    } catch (error) {
        console.log("Failed to delete user", error);
        toast.error("Failed to delete user");
        return error;
    }
}

//get all users in admin dashboard route call
export async function getAllUsers() {
    try {
        const res = await axiosInstance.get(`/api/admin/users`)
        return res.data
    } catch (error) {
        console.log("Failed to fetch users data", error);
        toast.error(error.response.data);
        return error
    }
}

export async function getAllRoles() {
    try {
        const res = await axiosInstance.get("/api/admin/getRoles")
        return res
    }
    catch (err) {
        console.log("Error in getRoles", err)
        return err;
    }
}

//admin can block the user route call
export async function blockUserInAdmin(userId) {
    try {
        const res = await axiosInstance.put(`/api/admin/blockUser/${userId}`)
        console.log("User blocked successfully", res.data);

        const updatedStatus = res.data.status;

        if (updatedStatus === "blocked") {
            toast.success("User blocked successfully...");
        }
        else {
            toast.success("User unblocked successfully...");
        }
        return res.data
    } catch (error) {
        console.log("Failed to block user", error);
        toast.error("Failed to block user");
    }
}

//connect Request call 
export async function sendRequest(body) {
    try {
        const res = await axiosInstance.post("/api/connections/send", body);
        console.log("Connection request sent successfully", res.data);
        toast.success("Connection request sent successfully...");
    // ot.toast('', 'Connection request sent successfully', { variant: 'success' ,placement: 'top-right'})       

    } catch (error) {
        // toast.error("Failed to send connection request");
            // ot.toast('', 'Failed to send connection request', { variant:"danger",placement: 'top-right'})       

        console.log("Failed to send connection request", error);
    }
}

//pending request call
export async function getPendingRequests() {
    try {
        const res = await axiosInstance.get("/api/connections/pending");
        return res.data
    } catch (error) {
        console.log("Failed to fetch pending requests", error);
        toast.error("Failed to fetch pending requests..!");
    }
}

//accept connection request call
export async function acceptRequest(requestId, body) {
    try {
        const res = await axiosInstance.put(`/api/connections/accept/${requestId}`, body);
        console.log("Connection request accepted successfully", res.data);
        if (body.status === "accepted") {
            toast.success("Connection request accepted successfully...");
        } else {
            toast.success("Connection request ignored successfully...");
        }
    } catch (error) {
        toast.error("Failed to accept connection request..!");
        console.log("Failed to accept connection request", error);
    }
}

//get all connection call
export async function getAllConnections() {
    try {
        const res = await axiosInstance.get("/api/connections");
        return res.data;
    } catch (error) {
        console.log("Failed to fetch coonections", error);
        toast.error("Failed to fetch connections..!");
    }
}

//post payment details update call
export async function paymentDetails(userId, body) {
    try {
        const res = await axiosInstance.post(`/api/auth/payment/${userId}`, body);
        console.log("payment data", res.data);
        toast.success("Payment details updated successfully...")
        return res.data
    } catch (error) {
        console.log("payment details update error", error)
        toast.error("Failed to Payment details...!")
    }
}

//get payment details admin call
export async function getPaymentUsers() {
    try {
        const res = await axiosInstance.get("/api/admin/payment")
        return res.data;
    } catch (error) {
        console.log("failed to fetch get payment data",error);
        toast.error("Failed to fetch Users payment ...!");
        return error
    }
}




export async function addRole(body) {
    try {
        const response = await axiosInstance.post("/api/admin/addRole", body)
        toast.success("Role Created Successfully")

        return response?.data
    }
    catch (error) {
        console.log("Error in addRole routes", error)
        toast.error("Role Creation Failed! Please try Again")

        return error
    }
}

export async function updateRole(roleId, body) {
    try {
        const res = await axiosInstance.put(`/api/admin/updateRole/${roleId}`, body)
        toast.success("Role Updated Successfully")
        return res.data;
    }
    catch (error) {
        console.error("error in updateRole", error)
        toast.error("Role Update Failed")
        return error
    }
}

export async function deleteRole(roleId) {
    try {
        const response = await axiosInstance.delete(`/api/admin/deleteRole/${roleId}`)
        toast.success("Role Deleted Successfully")
        return response?.data
    }
    catch (error) {
        console.log("Error in deleteRole routes", error)
        // toast.error("Role Creation Failed! Please try Again")

        return error
    }
}

export async function getAllUsersByAdmin() {
    try {
        const res = await axiosInstance.get("/api/admin/getAllUsersByAdmin")
        return res.data;
    }
    catch (error) {
        console.log("Error in getAllUSersByAdmin", error)
        return error;
    }
}

export async function createUser(body) {
    try {
        const res = await axiosInstance.post("/api/admin/addUser", body)
        return res.data;
    }
    catch (error) {
        console.log("Error in createUser", error)
        return error;
    }
}

export async function updateUser(body) {
    try {
        const res = await axiosInstance.put("/api/admin/updateUser", body)
        toast.success("User data Updated Successfully")
        return res.data;
    }
    catch (error) {
        console.log("Error in updateUser", error)
        return error;
    }
}

export async function updateMemberRole(id, roleId) {
    try {
        console.log({ id, roleId })
        const res = await axiosInstance.patch("/api/admin/updateMemberRole", { id, roleId })
        toast.success("User Role Updated!")
        return res.data;
    }
    catch (error) {
        console.log("Error in updateMemberRole", error)
        return error;
    }
}

export async function updateMemberFromAdmin(memberData) {
    try {
        const res = await axiosInstance.put(`/api/admin/update-profile`, memberData);
        toast.success("Member Update Successfull")
        return res.data;
    }
    catch (error) {
        console.log("Error in updateMemberFromAdmin", error)
        return error;
    }
}

export async function deleteUser(userId) {
    try {

        const res = await axiosInstance.delete(`/api/admin/deleteUser/${userId}`)
        toast.success("User Deleted Successfully")
        return res.data;
    }
    catch (error) {
        console.log("Error in deleteUser", error)
        return error;
    }
}


//admin verified the user call
export async function paymentVerified(userId) {
    try {
        const res = await axiosInstance.put(`/api/admin/verify/${userId}`);
        console.log("payment verified log", res.data);
        toast.success("Payment verified successfully...")
        return res.data
    } catch (error) {
        console.log("failed to payment verified data",error);
        toast.error("Failed to payment verified...!");
        return error
    }
}

//admin send mail to user call
export async function paymentMail(userId) {
    try {
        const res = await axiosInstance.put(`/api/admin/mail/${userId}`);
        console.log("payment mail log", res.data);
        toast.success("Email send successfully...")
        return res.data
    } catch (error) {
        console.log("failed to email data",error);
        toast.error("Failed to send email...!");
        return error
    }
}

//get the user details without register call
export async function getUserDetails(email) {
    try {
        const res = await axiosInstance.get(
            "/api/auth/getUserDetails",
            {
                params: { email }   // query parameter
            }
        );
        return res.data
    } catch (error) {
        console.log("failed to response get users",error);
        return error
    }
}

//get findDoctors list call
export async function getFindDoctors() {
    try {
        const res = await axiosInstance.get("/api/user/finddoctor");
        return res.data
    } catch (error) {
        console.log("get find doctors call fail..!",error)
        return error
    }
}

//get call network related viewprofile details call
export async function getViewProfile(userId) {
    try {
        const res = await axiosInstance.get(`/api/user/viewprofile/${userId}`)
        return res.data
    } catch (error) {
        console.log("get view doctors call faild..!",error)
        return error    
    }
}

//get call network related viewprofile details call for seperate page
export async function getProfileDetails(userName) {
    try {
        const res = await axiosInstance.get(`/api/auth/viewProfileDetails?userName=${userName}`)
        return res.data
    } catch (error) {
        console.log("get view doctors call faild..!",error)
        return error
    }
}

//get user profile call
export async function getUserProfile(userId) {
    try {
        const res = await axiosInstance.get(`/api/auth/getviewprofile/${userId}`)
        return res.data
    } catch (error) {
        console.log("get user profile details ...!",error)
        return error
    }
}

//user login api call
export async function userLogin(loginData) {
    try {
        const res = await axiosInstance.post("/api/auth/userLogin", loginData);
        return res.data;
    } catch (error) {
        throw error.response?.data || error;
    }
}

//update profile with formdata
export async function updateProfileApi(formData) {
    try {
        // const token = localStorage.getItem("token");
        const res = await axiosInstance.put(
            "/api/user/update-profile",
            formData,
            {
                headers: {
                    // Authorization: `Bearer ${token}`,
                    "Content-Type": "multipart/form-data",
                },
            }
        );
// ot.toast('Bottom right', '',{ placement: 'bottom-left' })
        return res.data;

    } catch (error) {
        throw error.response?.data || error;
    }
}

//likes update post call
export async function likeViewProfile(userId) {
    try {
        const res = await axiosInstance.post(`/api/user/likeUserProfile/${userId}`)
        return res.data;
    } catch (error) {
        console.log("faild to like view profile...!",error)
        return error
    }
}

//remove the like delete call
// export async function removeLikeViewProfile(userId){
//     try {
//         const res= await axiosInstance.post(`/api/user/removeLike/${userId}`)
//         return res.data;
//     } catch (error) {
//         console.log("failed to Remove like...!");
//         return error
//     }
// }

//get the likes and count
// export async function getUserLikes(userId){
//     try {
//         const res = await axiosInstance.get(`/api/user/userLikes/${userId}`)
//         return res.data
//     } catch (error) {
//        console.log("failed to get User likes...!"); 
//     }
// }