// vite.config.mjs
import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';  // if you have React

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/js/app.jsx', 'resources/css/app.css'],  // adjust to your actual entry points
            refresh: true,
        }),
        react(),  // if using React
    ],
    server: {
        host: 'localhost',
        port: 5173,  // modern Vite prefers 5173 over 3000
        hmr: {
            host: 'localhost',
        },
    },
});