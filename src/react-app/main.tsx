import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import "./index.css";
import App from "./App.tsx";
import Home from "./pages/Home.tsx";
import Menu from "./pages/Cart.tsx";
import CategoryItems from "./pages/CategoryItems.tsx";
import Popular from "./pages/Popular.tsx";
import OmOss from "./pages/Om-Oss.tsx";

const router = createBrowserRouter([
	{
		element: <App />,
		children: [
			{ path: "/", element: <Home />, children: [
				{index: true, element: <Popular/>},
				{path: "category/:id", element: <CategoryItems/>}
			] },
			{ path: "/menu", element: <Menu /> },
			{ path: "/om-oss", element: <OmOss />},
		],
	},
]);

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<RouterProvider router={router} />
	</StrictMode>,
);
