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
  const files = readdirSync(directory, { withFileTypes: true })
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
  const featuredPatterns = [
    /room sample-1/i,
    /wall sample-1/i,
    /tv unit sample-1|tv unit-1/i,
  ];
  const featured = featuredPatterns.flatMap((pattern) => {
    const match = files.find((path) => pattern.test(relative(designSamplesDirectory, path)));
    return match ? [match] : [];
  });
  const featuredSet = new Set(featured);

  return [...featured, ...files.filter((path) => !featuredSet.has(path))];
}

function designSamplesPlugin(): Plugin {
  return {
    name: "design-samples",
    resolveId(id) {
      return id === designSamplesModuleId ? resolvedDesignSamplesModuleId : undefined;
    },
    load(id) {
      if (id !== resolvedDesignSamplesModuleId) return undefined;
      const imageSamples = listDesignSamples(designSamplesDirectory).map((path, index) => {
        const relativeSamplePath = relative(designSamplesDirectory, path);
        const filename = relativeSamplePath.split(sep).at(-1) ?? relativeSamplePath;
        const keywords = filename.toLowerCase();
        const categories = [
          ...(keywords.includes("wpc") || keywords.includes("pvc") || keywords.includes("wall")
            ? ["Wall Panels (WPC / PVC)"]
            : []),
          ...(keywords.includes("tv") ? ["TV Units"] : []),
          ...(keywords.includes("ceiling") || keywords.includes("celling")
            ? ["False Ceiling"]
            : []),
          ...(keywords.includes("mosaic") ||
          keywords.includes("mosec") ||
          keywords.includes("tile")
            ? ["Mosaic & Tiles"]
            : []),
          ...(keywords.includes("room") ? ["Full Rooms"] : []),
        ];
        const relativePath = relativeSamplePath
          .split(sep)
          .map(encodeURIComponent)
          .join("/");
        return {
          src: `/images/design-samples/${relativePath}`,
          filename,
          categories,
          featured: index < 3,
        };
      });
      return `export default ${JSON.stringify(imageSamples)};`;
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
