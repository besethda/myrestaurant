import { GiSushis } from "react-icons/gi";

const Category = ({name="sushi", items=49}:{name?:string, items?:number}) => {
  return (
    <a href={`/category/${name}`} className="colored hover:-translate-y-1 duration-140 hover:brightness-108 cursor-pointer aspect-4/5 w-50 shadow-lg shadow-gray-950/50">
      <img className="h-3/5 bg-amber-200 w-full rounded-t-lg"></img>
      <div className="relative p-3 h-2/5 rounded-b-lg flex flex-col-reverse inset-shadow-[0_5px_12px] inset-shadow-gray-900/40">
        <div className="-top-1/5 absolute glass brightness-80 rounded-[50%] p-1">
          <GiSushis size={32} />
        </div>
        <h4 className="p-1 text-sm text-white/70">{items} items</h4>
        <h3 className="text-white text-xl px-1">{name}</h3>
      </div>
    </a>
  )
}

export default Category