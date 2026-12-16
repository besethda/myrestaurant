import { LuPlus } from "react-icons/lu";
import { useCart } from "../context/CartContext";

const FoodItem = ({name="Pad Thai", cost=49, id, description="Handmade, with lime and peanut toppings"}:{name?:string, cost?:number, id:number, description?:string}) => {

  const safeDescription = description.length > 55 ? description.slice(0,55) + "..." : description
  const cart  = useCart()

  return (
    <div className="colored shrink-0 aspect-4/5 w-60 shadow-lg shadow-gray-950/50">
      <img className="h-4/7 bg-amber-200 w-full rounded-t-lg"></img>
      <div className="relative p-3 h-3/7 rounded-b-lg flex flex-col-reverse inset-shadow-[0_5px_12px] inset-shadow-gray-900/40">
        <div className="flex justify-between p-1 relative">
          <h4 className="text-white/80 text-sm">{cost / 100} -:kr</h4>
          <div onClick={()=> cart?.add(id)} className="absolute right-0 bottom-1 duration-80 hover:bg-blue-950/30 hover:bottom-1.5 cursor-pointer p-1 rounded-[50%]">
            <LuPlus color="white" size={28} />
          </div>
        </div>
        <p className="p-1 h-1/2 text-white text-sm overfl">{safeDescription}</p>
        <h3 className="text-white text-xl px-1">{name}</h3>
      </div>
    </div>
  )
}

export default FoodItem