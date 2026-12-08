import Category from "../assets/components/Category";
import { Outlet } from "react-router";

const Home = () => {
	return (
		<div className="p-8 flex-1">
			<div className="flex flex-col py-2.5">
				<h2 className="text-white py-5 text-3xl">Categories</h2>
				<div className="flex gap-5">
					<Category name="pizza"/>
					<Category name="asian"/>
					<Category />
				</div>
			</div>
			<Outlet/>
		</div>
	);
};

export default Home;
