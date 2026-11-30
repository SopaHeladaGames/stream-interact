import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// En desarrollo (npm run panel:dev) el panel corre en :5173 y manda /api y /auth al backend,
// que escucha en el PORT del .env de la raíz (3000 si no hay).
// base './' para que el build también funcione dentro de Electron.
export default defineConfig(({ mode }) => {
  const rootEnv = loadEnv(mode, '..', '');
  const backend = `http://localhost:${rootEnv.PORT || 3000}`;
  return {
    plugins: [react()],
    base: './',
    define: { 'import.meta.env.VITE_BACKEND_PORT': JSON.stringify(rootEnv.PORT || '3000') },
    server: { port: 5173, proxy: { '/api': backend, '/auth': backend } }
  };
});
