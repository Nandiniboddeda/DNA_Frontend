import { QueryClient, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createEvent,
     deleteEvent,
      fetchEvents,
      getAllEvents,
      updateEvent,
     getAllUsersInUserDashboard, 
     deleteUserInAdmin,
     getAllUsers,
     blockUserInAdmin,
      adminLogin, 
      getHomePageData, 
      getAllRoles,
      addRole,
      deleteRole, sendRequest, getPendingRequests, acceptRequest, getAllConnections,
      paymentDetails,
      getPaymentUsers,
      getAllUsersByAdmin,
      createUser,
      deleteUser,
      updateRole,
      getMemberHomePageData,
      updateUser,
      updateMemberRole,
      paymentVerified,
      paymentMail,
      getUserDetails,
      updateMemberFromAdmin,
      getFindDoctors,
      getViewProfile} from "./routes";
import { toast } from "react-toastify";




export function useAdminLogin(){
    const queryClient=useQueryClient()
    return useMutation({
        mutationFn:(loginData)=>adminLogin(loginData),
        onSuccess:(response)=>{
             localStorage.setItem("token", response.token);
            console.log("admin login response :- ", response);
        },
        onError:(err)=>{
            console.log("Error in Admin Login",err)
            toast.error(err?.response?.data?.message)
        }
    })
}

export function useFetchHomePageData(){
    return useQuery({
        queryFn:()=>getHomePageData(),
        refetchOnWindowFocus:false,
        onSuccess:(res)=>{
            console.log("Fetched Home Page Data",res)
        },
        onError:(err)=>{
            console.log("Error in Home Page Data",err)
        }
    })
}

export function useFetchMemberHomePageData(){
    return useQuery({
        queryFn:()=>getMemberHomePageData(),
        refetchOnWindowFocus:false,
        onSuccess:(res)=>{
            console.log("Fetched member Home Page Data",res)
        },
        onError:(err)=>{
            console.log("Error in member Home Page Data",err)
        }
    })
}

export function useFetchEvents(){
    return useQuery(
        {
            queryKey:["fetchEvents"],
            queryFn:()=>fetchEvents(),
            refetchOnWindowFocus:false
        }
    )
}

export function useCreateEvent(){
    const queryClient=useQueryClient()
    return useMutation({
        queryKey:["createEvent"],
        mutationFn:(body)=>createEvent(body),
        onSuccess:()=>{
            queryClient.invalidateQueries({queryKey:["fetchEvents"]})
        }
    })
}

export function useDeleteEvent(){
    const queryClient=useQueryClient()
    return useMutation({
        queryKey:["deleteEvent"],
        mutationFn:(eventId)=>deleteEvent(eventId),
        onSuccess:()=>{
            queryClient.invalidateQueries({queryKey:["fetchEvents"]})
        }
    })
}

export function useUpdateEvent(){
    const queryClient=useQueryClient()
    return useMutation({
        queryKey:["updateEvent"],
        mutationFn:({eventId,body})=>updateEvent(eventId,body),
        onSuccess:()=>{
             queryClient.invalidateQueries({queryKey:["fetchEvents"]})
        }
    })
}

export function useGetAllEvents(){
    return useQuery({
        queryKey:[],
        queryFn:()=>getAllEvents(),
        refetchOnWindowFocus:false
    })
}


export function useFetchAllRoles(){
    return useQuery({
        queryKey:["roles"],
        queryFn:()=>getAllRoles(),
        refetchOnWindowFocus:false

    })
}


//get all users in user dashboard
export function useGetAllUsersInUserDashboard(){
    return useQuery({
        queryKey:["getAllUsersInUserDashboard"],
        queryFn: ()=>getAllUsersInUserDashboard(),
        refetchOnWindowFocus: false
    })
}


//delete the user in admin hook
export function useDeleteUserInAdmin(){
    const queryClient=useQueryClient()
    return useMutation({
        mutationFn: (userId)=> deleteUserInAdmin(userId),
        onSuccess: async() =>{
            await queryClient.invalidateQueries({ queryKey: ["adminUsers"] });
        }
    })
}

//getAll users in Admin dashboard hook
export function useAdminUsersData (){
    return useQuery({
        queryKey:["adminUsers"],
        queryFn: ()=> getAllUsers(),
        refetchOnWindowFocus: false
    })
}


//bloack the user in admin hook
export function useBlockUserInAdmin(){
    const queryClient = useQueryClient();

    return useMutation({
        queryKey: ["blockUserInAdmin"],
        mutationFn: (userId) =>blockUserInAdmin(userId),
        onSuccess:()=>{
            queryClient.invalidateQueries({ queryKey: ["adminUsers"] });
        }
    })
}

//send the request hook
export function useSendRequest() {
    const queryClient = useQueryClient();
    return useMutation({
        queryKey: ["sendRequest"],
        mutationFn: (body) => sendRequest(body),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["getPendingRequests"] })
        }
    })
}

//get all pending requests hook
// export function useGetAllPendingRequests() {
//     return useQuery({
//         queryKey:["fetchRoles"],
//         queryFn:()=>getAllRoles(),
//         refetchOnWindowFocus:false
//     })
// }

export function useCreateRole(){
    const queryClient=useQueryClient()
    return useMutation(
        {   
            mutationFn:(body)=>addRole(body),
            onSuccess:()=>{
                queryClient.invalidateQueries(["fetchRoles"])
            },
            onError:(err)=>{
                console.log("Error in useCreateRole",err)
            }

        }
    )
}

export function useUpdateRole(){
    const queryClient=useQueryClient()
    return useMutation({
        mutationFn:({roleId,body})=>updateRole(roleId,body),
        onSuccess:()=>{
                queryClient.invalidateQueries(["fetchRoles"])
            },
    })
}



export function useDeleteRole(){
    const queryClient=useQueryClient()
    return useMutation({
        mutationFn:(roleId)=>deleteRole(roleId),
        onSuccess:()=>{
                queryClient.invalidateQueries(["fetchRoles"])
            },
    })
}

export function useGetAllPendingRequests() {
    return useQuery({
        queryKey: ["getPendingRequests"],
        queryFn: () => getPendingRequests(),
        refetchOnWindowFocus: false
    })
}



//accept connection request call
export function useAcceptRequest() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ requestId, status }) =>
        acceptRequest(requestId, { status }),

        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["getPendingRequests"] });
            queryClient.invalidateQueries({ queryKey: ["getAllConnections"] });
        }
    })
}


// connection request hook
export function useGetAllConnections() {
    return useQuery({
        queryKey: ["getAllConnections"],
        queryFn: () => getAllConnections(),
        refetchOnWindowFocus: false
    })
}

export function useGetAllUsersByAdmin(){
    return useQuery({
        queryKey:["getAllUsersByAdmin"],
        queryFn:()=>getAllUsersByAdmin(),
        refetchOnWindowFocus:false
    })
}

export function useCreateUser(){
    const queryClient=useQueryClient()
    return useMutation({
        mutationFn:(body)=>createUser(body),
        onSuccess:()=>{
            queryClient.invalidateQueries({queryKey:["getAllUsersByAdmin"]})
        }
    })
}

export function useDeleteUser(){
    const queryClient=useQueryClient()
    return useMutation({
        mutationFn:(userId)=>deleteUser(userId),
        onSuccess:()=>{
            queryClient.invalidateQueries({queryKey:["getAllUsersByAdmin"]})
        }
    })
}

export function useUpdateUser(){
        const queryClient=useQueryClient()
     return useMutation({
        mutationFn:(body)=>updateUser(body),
        onSuccess:()=>{
            queryClient.invalidateQueries({queryKey:["getAllUsersByAdmin"]})
        }
    })
}

export function useUpdateMemberRole(){
    const queryClient=useQueryClient()
    return useMutation({
        mutationFn:({id,roleId})=>updateMemberRole(id,roleId),
        onSuccess:()=>{
            queryClient.invalidateQueries({queryKey:["adminUsers"]})
        }
    })
}

export function useUpdateMemberFromAdmin(){
    const queryClient=useQueryClient()
    return useMutation({
        mutationFn:(memberData)=>updateMemberFromAdmin(memberData),
        onSuccess:()=>{
            queryClient.invalidateQueries({queryKey:["adminUsers"]})
        }
    })
}


// payment details update hook
export function useUpdatePaymentDetails(){
    const queryClient = useQueryClient();
    return useMutation({
        queryKey: "paymentDetails",
        mutationFn: ({userId, body})=> paymentDetails(userId, body),
        onSuccess: ()=>{
            queryClient.invalidateQueries({ queryKey: ["paymentDetails"]})
        }
    })
}

//get all payment users
export function useGetPaymentUsers (){
    return useQuery({
        queryKey: ["getPaymentUsers"],
        queryFn: ()=> getPaymentUsers(),
        refetchOnWindowFocus: false
    })
}

//put payment verify
export function usePaymentVerified(){
    const queryClient = useQueryClient();
    return useMutation({
        queryKey: ["paymentVerified"],
        mutationFn: ({userId})=> paymentVerified(userId),
        onSuccess: ()=>{
            queryClient.invalidateQueries({queryKey: ["getPaymentUsers"]}),
            queryClient.invalidateQueries({queryKey: ["paymentVerified"]})
        }
    })
}

//put payment check mail
export function usePaymentMail(){
    const queryClient = useQueryClient();
    return useMutation({
        queryKey: ["paymentMail"],
        mutationFn: (userId)=> paymentMail(userId),
        onSuccess: ()=>{
            queryClient.invalidateQueries({queryKey: ["getPaymentUsers"]}),
            queryClient.invalidateQueries({queryKey: ["paymentMail"]})
        }
    })
}

//get the user details without register hook
export function useGetUserDetails(email){
    return useQuery({
        queryKey:["getUserDetails", email],
        queryFn: ()=> getUserDetails(email),
        enabled: false, 
        refetchOnWindowFocus:false
    })
}

//get findDoctor hook
export function useGetFindDoctor(){
    return useQuery({
        queryKey:["getFindDoctors"],
        queryFn: ()=> getFindDoctors(),
        refetchOnWindowFocus: false
    })
}

//get viewprofile hook
export function useGetViewProfile(userId){
    console.log("useGetViewProfile----useGetViewProfile",userId)
    return useQuery({
        queryKey: ["getViewProfile", userId],
        queryFn: ()=> getViewProfile(userId),
        enabled: !!userId,
        refetchOnWindowFocus: false
    })
}