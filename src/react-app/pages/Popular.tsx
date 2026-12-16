import { Link } from "react-router";
import FoodItem from "../components/FoodItem";
import { useFetch } from "../hooks/useFetch";
import { CategoryType, DishType } from "../types";

const Popular = () => {

	const result = useFetch<{ results: CategoryType[] }>("/api/categories")
	const dishResults = useFetch<{ results: DishType[] }>("/api/dishes")

	return (
		<div className="flex-1">
			{result?.data?.results.map((e, i)=> <div key={`category-${i}`} className="flex flex-col py-2.5">
				<Link to={`/category/${e.id}`} className="text-white py-5 text-3xl hover:underline">{e.name}</Link>
				<div className="flex gap-5 py-2.5 overflow-x-auto">
					{dishResults?.data?.results.filter(f=>f.category_id === e.id).map((g, h)=><FoodItem key={`dish-${h}`} id={g.id} name={g.name} description={g.description ?? ""} cost={g.price}/>)}
				</div>
			</div>)}
		</div>
	);
};

export default Popular;
