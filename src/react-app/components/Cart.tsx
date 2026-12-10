import { Dispatch, SetStateAction } from "react"
import { LuX } from "react-icons/lu";
import { useCart } from "../context/CartContext";
import CartItems from "./CartItems";


const SideCart = ({shown, setShown}: {shown:boolean, setShown: Dispatch<SetStateAction<boolean>>}) => {

  const cart = useCart()

  return (
    <div className={`h-full w-85 duration-200 shadow-2xl border-blue-200/40 border-l z-2 fixed top-24 ${shown ? "right-0" : "-right-85"} backdrop-blur-md bg-linear-180 from-gray-900/90 to-gray-400/50`}>
      <div className="flex mt-4 px-3">
        <div onClick={()=>setShown(false)} className="hover:bg-blue-300/15 rounded-[50%] p-1 duration-100 cursor-pointer">
          <LuX size={28} color="white" />
        </div>
      </div>
      <div className="w-full h-fit px-3 mt-3">
        {cart?.items.map((e,i)=><CartItems key={`cart-dish-${i}`} id={e.dishId} quantity={e.quantity}/>)}
        <div className="text-white text-lg mt-2 font-semibold">Total Kostnad: {}</div>
      </div>
    </div>
  )
}

export default SideCart