import { Share2 } from "lucide-react"
import ProfileView from "./NewProfile"
import DNALogo from "../../Common/DNALogo"



function ShareProfileView(){
    


     const bottomSection=[
        //    { id: 'like', label: 'Like', icon: BiLike ,path:"" },
            // { id: 'share', label: 'Share', icon: Share2,path:""  }
        ]

    return(
        <div className="h-screen w-screen flex flex-col gap-5 overflow-hidden">
            <header className="h-[100px] w-screen border-gray-200! border-b-1 flex items-center justify-center bg-white!">
                <DNALogo  size={200} />
            </header>
            <ProfileView className={`w-screen! h-full! pl-[70px]! pb-[100px]!`} bottomSections={bottomSection}/>
        </div>
    )
}

export default ShareProfileView

