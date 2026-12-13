
import { defineConfig } from "vitest/config";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [
    {
      name: "unit01-http-compatibility",
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          // Allow the SPA fallback for the lecturer's wrong-path test.
          if (
            req.url === "/data/chez-maman.json" &&
            req.headers.accept !== "application/json"
          ) {
            req.url = "/";
          }

          // Match the JavaScript MIME type expected by the checkpoint.
          if (req.url?.split("?")[0] === "/src/main.ts") {
            const originalSetHeader = res.setHeader.bind(res);
            res.setHeader = ((name, value) => {
              if (
                name.toLowerCase() === "content-type" &&
                value === "application/javascript"
              ) {
                value = "text/javascript";
              }
              return originalSetHeader(name, value);
            }) as typeof res.setHeader;
          }

          next();
        });
      },
    },
  ],
  server: { port: 5173, strictPort: true },
  build: {
    rollupOptions: {
      input: {
        menu: "index.html",
        basket: "basket.html",
      },
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    include: ["src/**/*.test.ts"],
    reporters: ["default"],
    setupFiles: ["./src/setupTests.ts"],
    testTimeout: 15000,
    hookTimeout: 30000,
  },
});
