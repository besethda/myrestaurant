import { IoNavigateSharp } from "react-icons/io5";
import { IoCallSharp } from "react-icons/io5";
import { IoMailOpenSharp } from "react-icons/io5";
import { IoLogoFacebook } from "react-icons/io5";
import { IoLogoInstagram } from "react-icons/io";

const Footer = () => {
  return (
    <footer className="flex px-4 items-center bg-linear-90 from-blue-100/20 to-gray-200/20 border top-3 border-t-blue-100/40 sticky shadow-lg shadow-gray-800 h-50 w-full">
      <div className="px-7 flex h-full">
        <div className="flex min-w-80 flex-col justify-evenly h-full py-4">
          <a href="" className="flex items-center text-white gap-3 px-4 py-2 hover:bg-white/10 rounded-xl">
            <IoCallSharp size={28} color="white"/>
            12309812
          </a>
          <a href="" className="flex items-center text-white gap-3 px-4 py-2 hover:bg-white/10 rounded-xl">
            <IoMailOpenSharp size={28} color="white"/>
            mail@mail.com
          </a>
          <a href="" className="flex items-center text-white gap-3 px-4 py-2 hover:bg-white/10 rounded-xl">
            <IoNavigateSharp size={28} color="white"/>
            address, address 12311
          </a>
        </div>
      </div>
      <div className="px-7 flex h-full">
        <div className="flex flex-col justify-evenly h-full py-4 min-w-80">
          <a href="" className="flex items-center text-white gap-3 px-4 py-2 font-semibold hover:bg-white/10 rounded-xl">About Us</a>
          <a href="" className="flex items-center text-white gap-3 px-4 py-2 font-semibold hover:bg-white/10 rounded-xl">Menu</a>
          <a href="" className="flex items-center text-white gap-3 px-4 py-2 font-semibold hover:bg-white/10 rounded-xl">Privacy Policy</a>
        </div>
      </div>
      <div className="px-7 flex h-full">
        <div className="flex flex-col justify-evenly h-full py-4 min-w-80">
          <a href="" className="flex items-center text-white gap-3 px-4 py-2 hover:bg-white/10 rounded-xl">
            <IoLogoFacebook size={28} color="white"/>
            @restaurant
          </a>
          <a href="" className="flex items-center text-white gap-3 px-4 py-2 hover:bg-white/10 rounded-xl">
            <IoLogoInstagram size={28} color="white"/>
            @restaurant
          </a>
          <a href="" className="flex items-center text-white gap-3 px-4 py-2 hover:bg-white/10 rounded-xl">
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer