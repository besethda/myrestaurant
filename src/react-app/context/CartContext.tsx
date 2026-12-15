import { createContext, ReactNode, useContext, useEffect, useState } from "react"

type CartItemType = {
  dishId: number,
  quantity: number
}

type Cart = {
  items:CartItemType[],
  add: (dishId:number)=>void,
  remove: (dishId:number)=>void,
  clear: ()=> void
}

const CartContext = createContext<Cart | null>(null)

export const CartProvider = ({children}: {children: ReactNode}) => {
  const [items, setItems] = useState<CartItemType[]>(()=> JSON.parse(localStorage.getItem("cart") ?? "[]"))

  useEffect(()=> {
    localStorage.setItem("cart", JSON.stringify(items))
  }, [items])

  const add = (dishId: number) => {
    setItems((currentItems)=> currentItems.some(i=> i.dishId === dishId) ? 
      currentItems.map(j=>(j.dishId === dishId ? {...j, quantity: j.quantity +1} : j)) :
      [...currentItems, {dishId, quantity: 1}]
    )}

  const remove = (dishId:number) => {
    setItems(currentItem=> currentItem.filter(i=> i.dishId !== dishId))
  }

  const clear = () => {
    localStorage.setItem("cart", "[]")
    setItems([])
  }

  return <CartContext value={{items, add, remove, clear}}>{children}</CartContext>
}

export const useCart = () => {
  const cart = useContext(CartContext)
  return cart
}