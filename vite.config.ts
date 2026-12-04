import {reactRouter} from '@react-router/dev/vite';
import {localHttps} from '@shopify/hydrogen/vite';
import {oxygen} from '@shopify/mini-oxygen/vite';
import tailwindcss from '@tailwindcss/vite';
import {defineConfig} from 'vite';

const oxygenPlugins = oxygen();
const oxygenPlugin = oxygenPlugins.find(
  (plugin) => plugin && 'name' in plugin && plugin.name === 'oxygen:main',
);
if (oxygenPlugin && 'api' in oxygenPlugin && oxygenPlugin.api?.registerPluginOptions) {
  oxygenPlugin.api.registerPluginOptions({
    compatibilityDate: '2026-04-01',
  });
}

export default defineConfig({
  plugins: [
    localHttps({
      enabled:
        process.env.VITE_LOCAL_HTTPS === '1' ||
        process.env.npm_lifecycle_event === 'dev:https',
    }),
    tailwindcss(),
    ...oxygenPlugins,
    reactRouter(),
  ],
  resolve: {
    tsconfigPaths: true,
  },
  build: {
    assetsInlineLimit: 0,
  },
  ssr: {
    optimizeDeps: {
      include: [
        'react',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
        'react-dom',
        'react-dom/server',
        'react-router',
        'react-router > cookie',
        'react-router > set-cookie-parser',
      ],
    },
  },
  server: {
    allowedHosts: ['.tryhydrogen.dev'],
  },
});
