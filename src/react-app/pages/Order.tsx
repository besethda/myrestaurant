import { Link, useSearchParams } from "react-router"
import { useFetch } from "../hooks/useFetch"
import { useCart } from "../context/CartContext"
import { useEffect } from "react"

type klarnaResult = {
  expires_at: string,
  klarna_reference: string,
  order_id: string,
  session_id: string,
  status: string,
  updated_at: string
}

const Success = () => {
  const [params] = useSearchParams()
  const cart = useCart()
  const id = params.get("sid")
  const result = useFetch<klarnaResult>(`/api/klarna/status/${id}`)

  useEffect(()=> {
    if(result?.data?.status === "COMPLETED") {
      cart && cart.clear()
    }
  }, [result])


  return (
    <div className="p-8 mt-24 mb-12 grow">
      <div className="w-full h-full flex justify-center items-center">
        {result && result.data?.status !== "COMPLETED" ? <div className="glass px-4 py-2">
            <h2 className="text-white text-xl font-semibold">Payment failed</h2>
            <Link to="/" className="text-white mt-3">Please try again</Link>
          </div> :
          <div className="">
            <h2 className="text-white text-xl font-semibold">Success!</h2>
            <Link to="/" className="text-white mt-3">Back to home</Link>
          </div>
          }
      </div>
    </div>
  )
}

export default Success