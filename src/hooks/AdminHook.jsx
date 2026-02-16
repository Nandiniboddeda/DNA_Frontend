import axios from "axios";
import { useEffect, useState } from "react"
import axiosInstance from "../axiosInstance";
import { toast } from 'react-toastify';

const useAdminUsers = () => {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const getAllUsers = async () => {
        try {
            setLoading(true);
            setError(null);

            const token = localStorage.getItem("token");

            const response = await axiosInstance.get(`/api/admin/users`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            })
            console.log("response all users data :-", response.data)
            setUsers(response.data.usersList || []);

        } catch (error) {
            console.log("response all users data error msg:-", error);
        } finally {
            setLoading(false);
        }
    };

    const adminLogin = async (loginData) => {
        try {
            setLoading(true);
            setError(null);

            const response = await axiosInstance.post("/api/auth/adminLogin", loginData);

            localStorage.setItem("token", response.data.token);

            console.log("admin login response :- ", response.data);

            toast.success("Admin login successfully");
            return {
                success: true,
                data: response.data
            };

        } catch (error) {
            console.log("error admin login", error);
            setError(error.response?.data?.message || "Admin login failed");
            toast.error(error.response?.data?.message || "Admin login failed");
            return {
                success: false,
                message: error.response?.data?.message || "Admin login failed"
            };
        } finally {
            setLoading(false);
        }
    }

    // useEffect(() => {
    //     const token = localStorage.getItem("token");
    //     if (token) {
    //         getAllUsers();
    //     }
    // }, [])

    return {
        users,
        loading,
        error,
        refetchUsers: getAllUsers,
        adminLogin,
    };
};

export default useAdminUsers;