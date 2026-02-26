import { useAuth } from "../context/AuthContext";


export function hasAccess(accessName){
    const{access}=useAuth()
    console.log("access in has access",access)

    if(accessName==="*"){
        return true
    }
    if(access?.includes("*")){
        return true;
    }

    if(access?.includes(accessName)){
        return true;
    }

    return false;
} 