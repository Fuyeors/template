// @fuyeor/{appName}-front-end/vite.config.js
import { defineConfig } from 'vite';
import { createViteConfig } from '@fuyeor/config';

export default defineConfig(() => {
  return createViteConfig(
    {
      server: {
        host: '0.0.0.0',
        port: 6777,
        allowedHosts: ['{appName}.localhost'],
        proxy: {
          '/v1': {
            target: 'http://localhost:6041',
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\/v1/, ''),
          },
        },
      },
    },
    import.meta.dirname,
  );
});
