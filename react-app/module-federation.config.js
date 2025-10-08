export const mfConfig = {
  name: "react_app",
  fileName : "remoteEntry.js",
  exposes: {
    "./App": "./src/App",
    "./Home": "./src/routes/Home",
    "./Products": "./src/routes/Products",
  },
  remotes: {
    host_app: "host_app@http://localhost:4000/remoteEntry.js",
  },
  shared: {
    react: { singleton: true, eager: true, requiredVersion: "19.2.0" },
    "react-dom": { singleton: true, eager: true, requiredVersion: "19.2.0" },
    "@reduxjs/toolkit": { singleton: true, eager: true },
    "react-redux": { singleton: true, eager: true },
  },
};
