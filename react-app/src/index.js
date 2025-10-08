import "./index.css";

import { Provider } from "react-redux";
import { RouterProvider, createBrowserRouter  } from "react-router-dom";
import { useState, useEffect, Suspense } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.js";

function AppWrapper() {
  const [store, setStore] = useState(null);

  useEffect(() => {
    import("host_app/reduxStore")
      .then((m) => setStore(m.store))
      .catch((err) => console.error("Failed to load host store", err));
  }, []);

  if (!store) return <div>Loading store...</div>;

  return (
    <Provider store={store}>
      <Suspense fallback={<div>Loading...</div>}>
        <App />
      </Suspense>
    </Provider>
  );
}

const root = createRoot(document.getElementById("root"));

root.render(<AppWrapper />);