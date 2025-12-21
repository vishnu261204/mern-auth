import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
        configure: (proxy) => {
          // Ensure Set-Cookie headers from backend are forwarded and compatible
          proxy.on('proxyRes', (proxyRes) => {
            const cookies = proxyRes.headers && proxyRes.headers['set-cookie'];
            if (cookies && Array.isArray(cookies)) {
              // Remove Domain attribute so cookie becomes host-only (dev server host)
              const rewritten = cookies.map(cookie => cookie.replace(/;\s*Domain=[^;]+/i, '')
                // Remove Secure flag for http dev
                .replace(/;\s*Secure/i, ''));
              proxyRes.headers['set-cookie'] = rewritten;
            }
          });
        }
      },
    },
  },
})
