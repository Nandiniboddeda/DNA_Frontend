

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