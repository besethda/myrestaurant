import { Link } from "react-router";
import { IoIosCart } from "react-icons/io";
import { IoCallSharp } from "react-icons/io5";
import { useCart } from "../context/CartContext";
import { Dispatch, SetStateAction } from "react";

const Header = ({setShown, shown}:{setShown:Dispatch<SetStateAction<boolean>>, shown:boolean}) => {

  const cart = useCart()

  return (
    <header className="h-24 z-10 fixed flex w-full justify-between backdrop-blur-md px-10 items-center bg-linear-90 from-blue-100/20 to-gray-200/20 border top-0 border-b-blue-100/40 shadow-lg shadow-gray-800">
      <Link to={"/"} className="">
        <img src="/public/logo.png" alt="logo" className="w-19" />
      </Link>
      <nav className="mr-3 flex gap-5 text-white text-2xl">
        <div onClick={()=>setShown(!shown)} className="text-white text-2xl rounded-[50%] button p-2 shadow-gray-800/30 relative hover:shadow-lg shadow-md active:shadow-none cursor-pointer">
          <IoIosCart size={32}/>
          <div className="absolute left-3/4 top-4/6 min-w-7 flex justify-center items-center p-1 aspect-square text-sm bg-blue-900/90 rounded-[50%]">{cart?.items.length}</div>
        </div>
        <a href="" className="text-white text-2xl rounded-[50%] button p-2 shadow-gray-800/30 hover:shadow-lg shadow-md active:shadow-none cursor-pointer">
          <IoCallSharp size={32} color="white"/>
        </a>
      </nav>
    </header>
  )
}

export default Header