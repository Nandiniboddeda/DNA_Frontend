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
            <header className="h-[80px] w-screen border-gray-200! border-b-1 flex items-center justify-between px-4! bg-white!">
                <DNALogo  size={120} />
                <p className="font-medium text-2xl">User Profile</p>
            </header> 
            <ProfileView className={`w-full! h-full! md:pl-[70px]! pb-[100px]! ml-0! mt-0!`} bottomSections={bottomSection}/>
        </div>
    )
}

export default ShareProfileView

