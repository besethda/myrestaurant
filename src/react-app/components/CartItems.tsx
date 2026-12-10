import { useFetch } from "../hooks/useFetch"
import { DishType } from "../types"

const CartItems = ({id, quantity}:{id:number, quantity:number}) => {

  const result = useFetch<{dish: DishType}>(`/api/dishinfo/${id}`)

  const name = result?.data?.dish?.name ?? ""
  const dishName = name.length > 20 ? `${name.slice(0, 19)}...` : name

  return (
    <div className="flex text-white justify-between border-b text-lg border-blue-200/20 py-1 font-semibold">
      <h3 className="">{dishName}</h3>
      {result?.data?.dish?.price && <h4 className="text-md">{result?.data?.dish.price / 100} -:kr</h4>}
    </div>
  )
}

export default CartItems