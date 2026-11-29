import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const devReactTransform = () => ({
  name: 'dev-react-transform',
  transformIndexHtml: {
    order: 'pre',
    handler(html, ctx) {
      if (ctx.server) {
        return html
          .replace('<link rel="stylesheet" href="css/react-bundle.css">', '')
          .replace(
            '<script src="js/react-bundle.js"></script>',
            '<script type="module" src="/React/react.jsx"></script>'
          );
      }
      return html;
    }
  }
});

export default defineConfig({
  plugins: [react(), devReactTransform()],
  server: {
    port: 5173,
    host: true
  },
  resolve: {
    alias: {
      '@': '/React'
    }
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify('production')
  },
  build: {
    outDir: '.',
    emptyOutDir: false,
    lib: {
      entry: 'React/react.jsx',
      formats: ['iife'],
      name: 'PortfolioReact',
      fileName: () => 'js/react-bundle.js',
      cssFileName: 'css/react-bundle'
    }
  }
});
