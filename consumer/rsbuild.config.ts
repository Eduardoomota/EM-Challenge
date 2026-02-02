import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import { pluginModuleFederation } from "@module-federation/rsbuild-plugin";
import { withZephyr } from "zephyr-rsbuild-plugin";

const isProd = process.env.NODE_ENV === "production";

export default defineConfig({
  plugins: [
    pluginReact(),
    pluginModuleFederation({
      name: "federation_consumer",
      remotes: {
        federation_provider:
          "federation_provider@http://localhost:3000/mf-manifest.json",
      },
      shared: ["react", "react-dom"],
    }),
    ...(isProd ? [withZephyr()] : []),
  ],
  server: {
    port: 2000,
  },
});
