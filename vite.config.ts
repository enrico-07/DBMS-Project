// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  nitro: {
    ...(process.env["VERCEL"] || process.env["NITRO_PRESET"] === "vercel"
      ? { preset: "vercel" }
      : {}),
  },
  vite: {
    optimizeDeps: {
      // Prepare all route dependencies together so first-time navigation cannot
      // invalidate React's optimized module while an older renderer is active.
      include: [
        "@tanstack/react-query",
        "@radix-ui/react-dialog",
        "@radix-ui/react-slot",
        "@radix-ui/react-switch",
        "class-variance-authority",
        "clsx",
        "lucide-react",
        "sonner",
        "tailwind-merge",
      ],
    },
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
