import Modal from "@mui/material/Modal"
import { RiErrorWarningLine } from "react-icons/ri";


function LogoutPopUp({isOpen=true,setIsOpen=()=>{},label,message,handleClick,buttonText}){
    


    function handleClose(){
        setIsOpen(false)
    }

    return(
        <>
            <Modal
            open={isOpen}
            onClose={handleClose}
            className="h-screen w-screen flex justify-center items-center"
            >
            <div className="p-7! bg-white w-[95vw] md:w-[30vw] flex flex-col items-center justify-center rounded-md border-none">
              <div className="h-[80%] w-full text-center flex flex-col justify-center items-center">
                <RiErrorWarningLine size={40} />
                <p className="text-black! text-xl font-medium pb-2!">{label}</p>
                <p className="">{message}</p>
                
              </div>
              <div className="pop-up-btns flex gap-2 items-center">
                <button className="bg-red-700! text-white!" onClick={() => handleClick()}>
                    <span>{buttonText}</span>
                </button>
                <button className="h-full" onClick={() => handleClose()}>
                    <span>Close</span>
                </button>
              </div>
            </div>
        </Modal>
        
        </>
    )
}


export default LogoutPopUp

