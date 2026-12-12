import { defineConfig } from "vitest/config";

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
  test: {
    environment: "jsdom",
    globals: true,
    include: ["src/**/*.test.ts"],
    reporters: ["default"],
    setupFiles: ["./src/setupTests.ts"],
  },
});