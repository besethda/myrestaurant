import { Link } from "react-router";
import { IoIosCart } from "react-icons/io";
import { IoCallSharp } from "react-icons/io5";

const Header = () => {
  return (
    <header className="h-24 z-10 flex justify-between backdrop-blur-md px-10 items-center bg-linear-90 from-blue-100/20 to-gray-200/20 border top-0 border-b-blue-100/40 sticky shadow-lg shadow-gray-800">
      <Link to={"/"} className="">
        <img src="/public/logo.png" alt="logo" className="w-19" />
      </Link>
      <nav className="mr-3 flex gap-5 text-white text-2xl">
        <Link className="text-white text-2xl rounded-[50%] button p-2 shadow-gray-800/30 hover:shadow-lg shadow-md active:shadow-none cursor-pointer" to="/menu">
          <IoIosCart size={32}/>
        </Link>
        <a href="" className="text-white text-2xl rounded-[50%] button p-2 shadow-gray-800/30 hover:shadow-lg shadow-md active:shadow-none cursor-pointer">
          <IoCallSharp size={32} color="white"/>
        </a>
      </nav>
    </header>
  )
}

export default Header