import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

export default defineConfig({
  plugins: [
    pluginReact(),
  
  ],
  dev: {
    port: 3000, // Opcjonalnie: zmiana portu
  }
  // Domyślnie Rsbuild jest zoptymalizowany pod kątem szybkości
});
