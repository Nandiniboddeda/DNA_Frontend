import { Share2 } from "lucide-react"
import ProfileView from "./NewProfile"
import DNALogo from "../../Common/DNALogo"



function ShareProfileView(){
    


     const bottomSection=[
        //    { id: 'like', label: 'Like', icon: BiLike ,path:"" },
            // { id: 'share', label: 'Share', icon: Share2,path:""  }
        ]

    return(
        <div className="h-screen w-screen flex flex-col overflow-hidden ">
            <div className="bg-[#1a1a1a]! h-[80px] bg-transparent! w-screen border-gray-200! border-b-1 flex items-center justify-center">
                <DNALogo  size={120} />
            </div> 
            <ProfileView className={`w-full! h-full! md:pl-[70px]! pb-[100px]! ml-0! mt-0!`} bottomSections={bottomSection}/>
        </div>
    )
}

export default ShareProfileView

