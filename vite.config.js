import { resolve } from "node:path";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

const root = import.meta.dirname;

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      // One entry per HTML page. Add new case studies or pages here.
      input: {
        main: resolve(root, "index.html"),
        "bereal-daily-prompt": resolve(root, "case-studies/bereal-daily-prompt/index.html"),
        "uc-davis-mobile-redesign": resolve(root, "case-studies/uc-davis-mobile-redesign/index.html"),
        sift: resolve(root, "case-studies/sift/index.html"),
        media: resolve(root, "media/index.html"),
      },
    },
  },
});
