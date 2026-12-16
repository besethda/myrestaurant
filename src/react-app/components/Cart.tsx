import { Dispatch, SetStateAction, useState } from "react"
import { LuX } from "react-icons/lu";
import { useCart } from "../context/CartContext";
import CartItems from "./CartItems";
import { useFetch } from "../hooks/useFetch";


const SideCart = ({shown, setShown}: {shown:boolean, setShown: Dispatch<SetStateAction<boolean>>}) => {

  const [paying, setPaying] = useState(false)
  const cart = useCart()
  const result = useFetch<{ total: number }>("/api/dishcost/", JSON.stringify(cart?.items ?? []))
  const checkout = async () => {
    if (cart?.items.some(i=> i.quantity < 1)) return
    setPaying(true)
    try {
      const res= await fetch("/api/klarna/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify(cart?.items)
      })
      if (!res.ok) throw new Error()
        const { redirect_url } = (await res.json()) as {redirect_url:string}
        window.location.href = redirect_url
    } catch {
      setPaying(false)
      console.log("error with payment")
    }
  }

  return (
    <div className={`w-full max-w-85 duration-200 shadow-2xl border-blue-200/40 border-l z-2 fixed top-24 bottom-0 right-0 ${shown ? "translate-x-0" : "translate-x-full"} backdrop-blur-md bg-linear-180 from-gray-900/90 to-gray-400/50`}>
      <div className="flex mt-4 px-3">
        <div onClick={()=>setShown(false)} className="hover:bg-blue-300/15 rounded-[50%] p-1 duration-100 cursor-pointer">
          <LuX size={28} color="white" />
        </div>
        <div className={`text-white w-full duration-200 -translate-x-3 relative ${cart?.items.length === 0 ? "translate-y-12" : "-translate-y-50"} text-lg mt-2 font-semibold text-center`}>Nothing here!</div>
      </div>
      <div className="w-full relative h-fit px-3 mt-3">
        {cart?.items.map((e,i)=><CartItems key={`cart-dish-${i}`} id={e.dishId} quantity={e.quantity}/>)}
        {result && result?.data && <div className="flex justify-between">
          <div className="text-white text-lg mt-2 font-semibold">Total Kostnad</div>
          <div className="text-white text-lg mt-2 font-semibold">{result?.data?.total / 100} -:kr</div>
          </div>}
        {cart?.items && cart?.items.length > 0 && <div className="w-full mt-12 flex justify-center">
            <button onClick={checkout} disabled={paying} className="disabled:opacity-50 text-white text-xl rounded-xl px-6 py-2 button p-2 shadow-gray-800/30 relative hover:shadow-lg shadow-md active:shadow-none cursor-pointer">Check out</button>
          </div>}
      </div>
    </div>
  )
}

export default SideCart