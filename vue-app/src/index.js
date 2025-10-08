import "./index.css";
import { createApp, h } from "vue";
import App from "./App.vue";
import {createVueRouter} from "./router.js";

export async function mountApp(el, base='/') {
  if (!el) el = "#app";
  const app = createApp({ render: () => h(App) });
  const router = createVueRouter(base);

  // Then register router
  app.use(router);
  // Finally mount the app
  app.mount(el);
  return app;
}

if (!window.__MICRO_FRONTEND__) {
  mountApp("#app");
}