import { LuLoaderCircle } from "react-icons/lu";
import "./loader.css"
import { Loader2, Loader2Icon, LoaderPinwheelIcon } from "lucide-react";
import { GiMedicines } from "react-icons/gi";
import { IoIosAddCircleOutline } from "react-icons/io";

export function LoaderIcon({className,iconSize="large"}){
    return (
        <div className={`hstack ${className}`} style={{gap: "var(--space-8)"}}>
            {/* <div aria-busy="true" data-spinner="small"></div> */}
            {/* <div aria-busy="true"></div> */}
            <div aria-busy="true" data-spinner={iconSize}></div>
            {/* <button aria-busy="true" data-spinner="small" disabled>Loading</button> */}
        </div>
    )
}