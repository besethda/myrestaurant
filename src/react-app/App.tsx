// Layout: shared by every route inside it. Child routes render at <Outlet />.
import { Outlet } from "react-router";
import Footer from "./components/Footer";
import Header from "./components/Header";
import SideCart from "./components/Cart";
import { useState } from "react";

function App() {

	const [shown, setShown] = useState<boolean>(false)

	return (
		<main className="bg-linear-30 overflow-hidden from-gray-900 to-gray-600 min-h-screen flex flex-col w-full">
			<Header setShown={setShown} shown={shown}/>
			<SideCart shown={shown} setShown={setShown}/>
			<Outlet />
			<Footer />
		</main>
	);
}

export default App;
