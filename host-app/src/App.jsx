import { Link, Outlet } from "react-router-dom";
import { lazy, Suspense } from "react";
import Header from "./components/Header.js";
import Footer from "./components/Footer.js";
import VueWrapper from "./VueWrapper.js";

// const VueHome = () => <VueWrapper loader={() => import("vue_app/Home")} />;
// const RemoteAHome = lazy(() => import("react_app/Home").then(m => ({ default: m.default || m})));
// const RemoteAProducts = lazy(() => import("react_app/Products").then(m => ({ default: m.default || m})));

const App = () => (

  <div className="mt-10 text-3xl mx-auto max-w-6xl">

     <nav style={{ padding: "1rem", borderBottom: "1px solid #ccc" }}>
        <Link to="/">Home</Link> |{" "}
        <Link to="storeA">Store A Home</Link> |{" "}
        <Link to="storeA/products">Store A Products</Link>|{" "}
        <Link to="storeB">Store B Home</Link> |{" "}
        <Link to="storeB/products">Store B Products</Link>
      </nav>

      <main style={{ padding: "1rem" }}>
        <Header />
        <Outlet />
        <Footer />
      </main>
  </div>
);

export default App;