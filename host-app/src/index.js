import "./index.css";

import ReactDOM from "react-dom/client";
import { lazy, Suspense } from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import {store} from "./store/index.js";
import VueWrapper from "./VueWrapper.js";
import ReactWrapper from "./ReactWrapper.js";

import App from "./App.jsx";

const LazyRemoteA = ReactWrapper(() => import("react_app/App"));

const LazyRemoteB = lazy(() =>
  import("vue_app/App").then((m) => ({
    default: () => <VueWrapper loader={() => Promise.resolve(m.default || m)} base="/storeB" />,
})))

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // main layout
    children: [
        {
            path: "/storeA/*",
            element: (
                <Suspense fallback={<div>Loading Remote App A   ...</div>}>
                    <LazyRemoteA basename="/storeA" />
                </Suspense>
            ),
        },
        {
            path: "/storeB/*",
            element: (
                <Suspense fallback={<div>Loading Remote App B   ...</div>}>
                    <LazyRemoteB />
                </Suspense>
            ),
        },
    ],
  },
]);


const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
    <Provider store={store}>
        <RouterProvider router={router} />
    </Provider>
);