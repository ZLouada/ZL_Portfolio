import { createServer, defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// Render the same React tree for crawlers and the first browser paint.
function prerenderHome(): Plugin {
  return {
    name: "prerender-home",
    apply: "build",
    async transformIndexHtml(html) {
      const server = await createServer({
        configFile: false,
        appType: "custom",
        esbuild: { jsx: "automatic" },
        server: { middlewareMode: true, hmr: false, watch: null },
      });
      try {
        const { render } = await server.ssrLoadModule("/src/prerender.tsx");
        return html.replace(
          '<div id="root"></div>',
          () => `<div id="root">${render()}</div>`,
        );
      } finally {
        await server.close();
      }
    },
  };
}

export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    prerenderHome(),
    mode === "development" && componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
