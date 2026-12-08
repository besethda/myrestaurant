import FoodItem from "../assets/components/FoodItem";

const Popular = () => {
	return (
		<div className="flex-1">
			<div className="flex flex-col py-2.5">
				<h2 className="text-white py-5 text-3xl">Popular Dishes</h2>
				<div className="flex gap-5 py-2.5">
					<FoodItem />
				</div>
			</div>
			<div className="flex flex-col py-2.5">
				<h2 className="text-white py-5 text-3xl">Deals</h2>
				<div className="flex gap-5 py-2.5">
					<FoodItem />
				</div>
			</div>
		</div>
	);
};

export default Popular;
