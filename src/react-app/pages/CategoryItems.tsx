import FoodItem from "../assets/components/FoodItem";

const CategoryItems = () => {
	return (
		<div className="flex-1">
			<div className="flex flex-col py-2.5">
				<h2 className="text-white py-5 text-3xl">Pizza</h2>
				<div className="flex gap-5 py-2.5">
					<FoodItem />
				</div>
			</div>
			<div className="flex flex-col py-2.5">
				<h2 className="text-white py-5 text-3xl">Thai</h2>
				<div className="flex gap-5 py-2.5">
					<FoodItem />
				</div>
			</div>
		</div>
	);
};

export default CategoryItems;
