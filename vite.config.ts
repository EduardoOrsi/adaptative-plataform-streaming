import { wayfinder } from '@laravel/vite-plugin-wayfinder';
import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';
import laravel from 'laravel-vite-plugin';
import { defineConfig, loadEnv } from 'vite';

const VITE_PORT = 5173;

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const LAN_HOST = env.VITE_DEV_HOST || '192.168.15.173';

  return {
    server: {
      host: true,          // 0.0.0.0
      port: VITE_PORT,
      strictPort: true,
      hmr: {
        host: LAN_HOST,    // host anunciado para o cliente
        port: VITE_PORT,   // porta do HMR
        protocol: 'ws',
        // clientPort: 5173 // descomente se um proxy/túnel expõe outra porta ao cliente
      },
    },
    plugins: [
      laravel({
        input: ['resources/js/app.ts'],
        ssr: 'resources/js/ssr.ts',
        refresh: true,
      }),
      tailwindcss(),
      wayfinder({ formVariants: true }),
      vue({
        template: {
          transformAssetUrls: {
            base: null,
            includeAbsolute: false,
          },
        },
      }),
    ],
  };
});
