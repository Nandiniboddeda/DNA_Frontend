import { Share2 } from "lucide-react"
import ProfileView from "./NewProfile"
import DNALogo from "../../Common/DNALogo"



function ShareProfileView(){
    


     const bottomSection=[
        //    { id: 'like', label: 'Like', icon: BiLike ,path:"" },
            // { id: 'share', label: 'Share', icon: Share2,path:""  }
        ]

    return(
        <div className="relative h-screen w-screen flex flex-col overflow-hidden ">
            <div className="absolute top-0 w-screen border-gray-200! flex items-center justify-center z-50">
                <div className="-mt-[80px]! pt-[50px]! h-[180px] w-[180px] rounded-full bg-white flex items-end justify-center">
                    <DNALogo  size={120} className="mt-[240px]!"/>
                </div>
            </div> 
            <ProfileView className={`w-full! h-full! px-[8%]! pb-[100px]! ml-0! mt-0!`} bottomSections={bottomSection}/>
        </div>
    )
}

export default ShareProfileView

