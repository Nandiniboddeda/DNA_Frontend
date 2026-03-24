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
           
            <ProfileView fromShareView={true} className={`w-full! h-full! md:px-[8%]! pb-[100px]! ml-0! mt-0!`} bottomSections={bottomSection}/>
        </div>
    )
}

export default ShareProfileView

