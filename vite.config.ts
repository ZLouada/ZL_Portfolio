import { createServer, defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// Render the same React tree for crawlers and the first browser paint.
function prerenderPages(): Plugin {
  return {
    name: "prerender-pages",
    apply: "build",
    enforce: "post",
    generateBundle: {
      order: "post",
      async handler(_, bundle) {
        const entry = bundle["index.html"];
        if (entry?.type !== "asset") throw new Error("Missing index template");
        const server = await createServer({
          configFile: false,
          appType: "custom",
          esbuild: { jsx: "automatic" },
          server: { middlewareMode: true, hmr: false, watch: null },
        });
        try {
          const { renderPages } =
            await server.ssrLoadModule("/src/prerender.tsx");
          const pages: Record<string, string> = renderPages(
            String(entry.source),
          );
          for (const [fileName, source] of Object.entries(pages)) {
            if (fileName === "index.html") entry.source = source;
            else this.emitFile({ type: "asset", fileName, source });
          }
        } finally {
          await server.close();
        }
      },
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
    prerenderPages(),
    mode === "development" && componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
