import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    // This makes process.env available in your client-side code.
    // Vercel/Netlify will replace process.env.API_KEY with your secret key during the build.
    'process.env': process.env
  }
})
