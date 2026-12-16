import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // On Vercel (VERCEL=1) the site must be told where the API lives; without it
  // the build would silently fall back to http://localhost:5000 and every
  // visitor would see "Cannot reach the server". Fail the build instead.
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  if (process.env.VERCEL && !env.VITE_API_BASE_URL) {
    throw new Error(
      'VITE_API_BASE_URL is not set. Add it in Vercel → Project → Settings → Environment Variables ' +
        '(e.g. https://your-api.example.com/api/v1) and redeploy.',
    )
  }

  return {
    plugins: [react(), tailwindcss()],
    server: {
      port: 5173,
    },
  }
})
