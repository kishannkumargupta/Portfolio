import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

// Plain Vite + React setup — no server-rendering framework, no build wrapper.
// Three plugins, each doing one clear job:
//   - tsconfigPaths: lets us write imports like "@/components/..." instead
//     of "../../components/..." (the "@/*" alias is defined in tsconfig.json)
//   - tailwindcss:   compiles the Tailwind classes used across the app
//   - react:         compiles JSX/TSX and enables React Fast Refresh in dev
export default defineConfig({
  plugins: [tsconfigPaths(), tailwindcss(), react()],
});
