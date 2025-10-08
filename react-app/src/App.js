import { Outlet, NavLink, createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./routes/Home.js";
import Products from "./routes/Products.js";

export default function App(basename = '/') {
  const router = createBrowserRouter(
    [
      { path: "", element: <Home /> },
      { path: "products", element: <Products /> },
    ],
    { basename: basename.basename || "/" }
  );

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow p-10">
        <RouterProvider router={router} />
      </main>
    </div>
  );
}
