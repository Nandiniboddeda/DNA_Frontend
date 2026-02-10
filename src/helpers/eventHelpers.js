
export function getEventStatus(date){
    const eventDate=new Date(date)
    const now=new Date();

    const msPerDay=86400000


    
        const dateDiff=eventDate?.getTime()-now?.getTime()
        if(dateDiff<0){
            return "Completed"
        }
        else {
            const days=dateDiff/msPerDay
            if(days<=7){
                return "Ongoing"
            }
            else{
                return "Upcoming"
            }
        }
    
}