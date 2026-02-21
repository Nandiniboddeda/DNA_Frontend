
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


 export function handleEventTrailerUrl(eventTrailer){

    const eventsUrlArr=eventTrailer.split("/")
    const youtubeString=`https://www.youtube.com/embed/${eventsUrlArr[3]}` 
    console.log("youtubeStringgggg",youtubeString)
    return youtubeString
  }

  export function googleMapsLink(location){

    const encodedLink=encodeURIComponent(location)

    const googleLink=`https://www.google.com/maps/place/${encodedLink}`

    return googleLink

}