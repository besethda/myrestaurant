import { IoNavigateSharp } from "react-icons/io5";
import { IoCallSharp } from "react-icons/io5";
import { IoMailOpenSharp } from "react-icons/io5";
import { IoLogoFacebook } from "react-icons/io5";
import { IoLogoInstagram } from "react-icons/io";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="flex flex-col gap-6 md:flex-row px-4 py-6 z-30 md:items-center bg-linear-45 to-[#4e5563] from-[#374050] border top-3 border-t-blue-100/40 sticky shadow-lg shadow-gray-800 md:h-50 w-full">
      <div className="px-7 flex h-full">
        <div className="flex md:min-w-80 flex-col justify-evenly h-full">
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
        <div className="flex flex-col justify-evenly h-full md:min-w-80">
          <Link to="/om-oss" className="flex items-center text-white gap-3 px-4 py-2 font-semibold hover:bg-white/10 rounded-xl">Om Oss</Link>
          <Link to="/" className="flex items-center text-white gap-3 px-4 py-2 font-semibold hover:bg-white/10 rounded-xl">Meny</Link>
          <a href="" className="flex items-center text-white gap-3 px-4 py-2 font-semibold hover:bg-white/10 rounded-xl">Privacy Policy</a>
        </div>
      </div>
      <div className="px-7 flex h-full">
        <div className="flex flex-col justify-evenly h-full md:min-w-80">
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
      <div className="flex px-7 flex-col text-white justify-evenly h-full md:min-w-80">
        <h3 className="text-lg font-semibold">Öppetider</h3>
        <p className="text-sm">Mon: stängt</p>
        <p className="text-sm">Tis: 10:30- 14:30</p>
        <p className="text-sm">Ons - Fre: 10:30- 20:00</p>
        <p className="text-sm">Lör - Son: 13:00-20:00</p>
      </div>
      <div className="grow flex justify-end px-10">
        <Link to="/">
          <img src="/public/logo.png" alt="logo" className="w-30"/>
        </Link>
      </div>
    </footer>
  )
}

export default Footer