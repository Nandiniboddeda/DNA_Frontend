import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createEvent, deleteEvent, fetchEvents,getAllEvents,updateEvent, getAllUsersInUserDashboard, deleteUserInAdmin, getAllUsers, blockUserInAdmin } from "./routes";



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