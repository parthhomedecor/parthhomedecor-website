import { readdirSync } from "node:fs";
import { relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import type { Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const designSamplesModuleId = "virtual:design-samples";
const resolvedDesignSamplesModuleId = `\0${designSamplesModuleId}`;
const projectDirectory = fileURLToPath(new URL(".", import.meta.url));
const designSamplesDirectory = resolve(projectDirectory, "public", "images", "design-samples");

function listDesignSamples(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true })
    .flatMap((entry) => {
      const path = resolve(directory, entry.name);
      if (entry.isDirectory()) return listDesignSamples(path);
      return /\.(jpe?g|png|webp)$/i.test(entry.name) ? [path] : [];
    })
    .sort((left, right) =>
      relative(designSamplesDirectory, left).localeCompare(
        relative(designSamplesDirectory, right),
        undefined,
        { numeric: true, sensitivity: "base" },
      ),
    );
}

function designSamplesPlugin(): Plugin {
  return {
    name: "design-samples",
    resolveId(id) {
      return id === designSamplesModuleId ? resolvedDesignSamplesModuleId : undefined;
    },
    load(id) {
      if (id !== resolvedDesignSamplesModuleId) return undefined;
      const imageUrls = listDesignSamples(designSamplesDirectory).map((path) => {
        const relativePath = relative(designSamplesDirectory, path)
          .split(sep)
          .map(encodeURIComponent)
          .join("/");
        return `/images/design-samples/${relativePath}`;
      });
      return `export default ${JSON.stringify(imageUrls)};`;
    },
    configureServer(server) {
      server.watcher.add(designSamplesDirectory);
      server.watcher.on("all", (_event, file) => {
        const normalizedPath = resolve(file);
        if (!normalizedPath.startsWith(`${designSamplesDirectory}${sep}`)) return;
        const module = server.moduleGraph.getModuleById(resolvedDesignSamplesModuleId);
        if (module) server.moduleGraph.invalidateModule(module);
        server.ws.send({ type: "full-reload" });
      });
    },
  };
}

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [react(), tailwindcss(), designSamplesPlugin()],
});
