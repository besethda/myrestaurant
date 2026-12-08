// Layout: shared by every route inside it. Child routes render at <Outlet />.
import { Outlet } from "react-router";
import Footer from "./assets/components/Footer";
import Header from "./assets/components/Header";

function App() {
	return (
		<main className="bg-linear-30 from-gray-900 to-gray-600 min-h-screen w-full">
			<Header />
			<Outlet />
			<Footer />
		</main>
	);
}

export default App;
