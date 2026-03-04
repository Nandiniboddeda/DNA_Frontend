import { getEventStatus } from "./eventHelpers";


function classifyEvents(allEvents){
        let pastEvents=[]
        let currentEvents=[]
        let upcomingEvents=[]

    allEvents?.length > 0 && allEvents?.forEach(event => {
      console.log("event in all events", event)
      switch (getEventStatus(event.startDate)) {
        case "Completed":
           pastEvents.push(event)
          break;
        case "Ongoing":
          currentEvents.push(event)
          break;
        case "Upcoming":
          upcomingEvents.push(event)
          break;
      }
    });

    return{pastEvents,currentEvents,upcomingEvents}
}

export default classifyEvents