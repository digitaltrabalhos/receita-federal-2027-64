import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import netlify from "@netlify/vite-plugin-tanstack-start";

// Netlify handles TanStack Start SSR through its Functions runtime.
// Keep the existing project plugin configuration and add Netlify's adapter.
export default defineConfig({
  nitro: false,
  vite: {
    plugins: [netlify()],
  },
  tanstackStart: {
    server: { entry: "server" },
  },
});
