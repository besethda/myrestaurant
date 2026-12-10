import { LuTrash2 } from "react-icons/lu"
import { useFetch } from "../hooks/useFetch"
import { DishType } from "../types"
import { useCart } from "../context/CartContext"

const CartItems = ({id, quantity}:{id:number, quantity:number}) => {

  const result = useFetch<{dish: DishType}>(`/api/dishinfo/${id}`)
  const cart = useCart()
  const name = result?.data?.dish?.name ?? ""
  const dishName = name.length > 20 ? `${name.slice(0, 19)}...` : name

  return (
    <div className="flex relative group overflow-y-hidden text-white justify-between border-b text-lg border-blue-200/20 py-1 font-semibold">
      <h3 className={`relative group-hover:-translate-y-7 duration-200`}>{`${dishName} ${quantity > 1 ? "x" : ""}${quantity > 1 ? quantity: ""}`}</h3>
      <div onClick={()=> cart?.remove(id)} className="absolute translate-y-9 duration-200 px-2 group-hover:translate-y-1 cursor-pointer">
        <LuTrash2 size={20} color="white" />
      </div>
      {result?.data?.dish?.price && <h4 className="text-md">{result?.data?.dish.price / 100} -:kr</h4>}
    </div>
  )
}

export default CartItems