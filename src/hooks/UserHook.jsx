import { useEffect, useState } from "react"
import axiosInstance from "../axiosInstance";


const useUserHook = () => {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] =useState(null);
    const [userCount, setUserCount] = useState([]);

    const getAllUsersInUserDashboard = async () => {
       try {
         setLoading(true);
         setError(null);
         
        //  const token = localStorage.getItem("token");

         const response = await axiosInstance.get(`/api/userscount`, {
            headers: {
                // Authorization: `Bearer ${token}`
            }
         })
         console.log("response all users data :-", response.data)
         setUsers(response.data.usersList || []);
         setUserCount(response.data.usersCount || 0);
       } catch (error) {
            console.log("response all users data error msg:-", error);
       }   finally {
            setLoading(false);
       }
    }

    useEffect(() => {
        const token = localStorage.getItem("token");
        if(token){
            getAllUsersInUserDashboard();
        }    
    }, [])


    return{
        users,
        userCount,
        loading,
        error,
        getAllUsersInUserDashboard
    }
}

export default useUserHook;