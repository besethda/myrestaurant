import { IconType } from "react-icons";
import { FaPizzaSlice } from "react-icons/fa6";
import { GiCupcake, GiGarlic, GiHamburger, GiNoodles, GiSteak, GiSushis, GiTomato, GiForkKnifeSpoon } from "react-icons/gi";
import { Link } from "react-router";
import { useFetch } from "../hooks/useFetch";

const icons: Record<string, IconType> = {
  FaPizzaSlice, GiCupcake, GiGarlic, GiHamburger, GiNoodles, GiSteak, GiSushis, GiTomato, GiForkKnifeSpoon
};

const Category = ({name="Alla Rätter", id, items, icon="GiForkKnifeSpoon", currentCategory}:{name?:string, id?:number, items?:string, icon?:string, currentCategory:boolean}) => {

  const Icon = icons[icon] ?? GiForkKnifeSpoon;
  const result = useFetch<{number: {items: string}}>(`/api/categories/${id}/items`)
  const itemCount = items ? items : result?.data?.number.items

  return (
    <Link to={id ? `/category/${id}` : `/`} className={`colored shrink-0 hover:-translate-y-1 duration-140 hover:brightness-108 cursor-pointer ${currentCategory ? `aspect-6/4 w-83`: `aspect-4/5 w-50`} shadow-lg shadow-gray-950/50`}>
      <img className="h-3/5 bg-amber-200 w-full rounded-t-lg"></img>
      <div className="relative p-3 h-2/5 rounded-b-lg flex flex-col-reverse inset-shadow-[0_5px_12px] inset-shadow-gray-900/40">
        <div className="-top-1/5 absolute glass bg-blue-950/40 rounded-[50%] p-1">
          <Icon size={32} className="brightness-110 text-white"/>
        </div>
        <h4 className="p-1 text-sm text-white/70">{`${itemCount} ${Number(itemCount) === 1 ? "item" : "items"}`}</h4>
        <h3 className="text-white text-xl px-1">{name}</h3>
      </div>
    </Link>
  )
}

export default Category