import Category from "../components/Category";
import { Outlet, useParams } from "react-router";
import { useFetch } from "../hooks/useFetch";
import { CategoryType } from "../types";

const Home = () => {

	const result = useFetch<{ results: CategoryType[] }>("/api/categories")
	const dishCount = useFetch<{number: {items: string}}>("/api/dish-count")
	const { id = 90 } = useParams()

	return (
		<div className="p-4 md:p-8 flex-1 mt-24 mb-12 grow">
			<title>Simons Restaurang</title>
			<div className="flex flex-col py-2.5">
				<h2 className="text-white py-5 text-3xl">Categories</h2>
				<div className="flex gap-5 overflow-x-auto py-2">
					{dishCount?.data?.number.items && <Category key={`category-alla`} currentCategory={id === 90 ? true : false} items={dishCount?.data?.number.items}/>}
					{result?.data?.results.map((e, i)=> <Category key={`category-${i}`} id={e.id} name={e.name} icon={e.icon} currentCategory={e.id === Number(id) ? true : false}/>)}
				</div>
			</div>
			<Outlet/>
		</div>
	);
};

export default Home;
