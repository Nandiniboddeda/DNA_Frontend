import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createEvent, deleteEvent, fetchEvents,getAllEvents,updateEvent, getAllUsersInUserDashboard } from "./routes";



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
        queryKey:[],
        queryFn: ()=>getAllUsersInUserDashboard(),
        refetchOnWindowFocus: false
    })
}