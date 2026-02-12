

export function getFullDate(date){
    const dateObj=new Date(date)

    const dateString=dateObj.toLocaleDateString("en-In",{
        weekday:"short",
        day:"2-digit",
        month:"short",
        year:"numeric"
        })

    return dateString;
   
}

export function getTime(date){
    const dateObj=new Date(date)

    const timeString=dateObj.toLocaleTimeString("en-In",{
        hour:"numeric",
        minute:"2-digit"
    });
    return timeString;
}

export function toInputDate(date){
    if(!date) return ""
    if (!date) return "";
    const dateObj = new Date(date);
    
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    
    return `${year}-${month}-${day}`;
}

export function toInputTime(date) {
    if (!date) return "";
    const dateObj = new Date(date);
    
    const hours = String(dateObj.getHours()).padStart(2, '0');
    const minutes = String(dateObj.getMinutes()).padStart(2, '0');
    
    return `${hours}:${minutes}`;
}