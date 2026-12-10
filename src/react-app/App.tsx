// Layout: shared by every route inside it. Child routes render at <Outlet />.
import { Outlet } from "react-router";
import Footer from "./components/Footer";
import Header from "./components/Header";

function App() {
	return (
		<main className="bg-linear-30 from-gray-900 to-gray-600 min-h-screen flex flex-col w-full">
			<Header />
			<Outlet />
			<Footer />
		</main>
	);
}

export default App;
