import { useParams } from "react-router";
import FoodItem from "../components/FoodItem";
import { useFetch } from "../hooks/useFetch";
import { DishType } from "../types";

const CategoryItems = () => {

	const { id = 0 } = useParams()
	const categoryName = useFetch<{ category:{ name: string }}>(`/api/categories/${id}/name`)
	const results = useFetch<{ results: DishType[] }>(`/api/categories/${id}/dishes`)

	return (
		<div className="flex-1">
			<div className="flex flex-col py-2.5">
				<h2 className="text-white py-5 text-3xl">{categoryName?.data?.category?.name}</h2>
				<div className="flex gap-5 py-2.5 flex-wrap">
					{results?.data?.results.map((e, i)=> <FoodItem key={`dish${i}`} name={e.name} cost={e.price} id={e.id} />)}
				</div>
			</div>
		</div>
	);
};

export default CategoryItems;
