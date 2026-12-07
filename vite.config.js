import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';

const githubPages = process.env.VITE_GITHUB_PAGES === 'true';
const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? '';
const githubPagesBase = repositoryName.endsWith('.github.io') || repositoryName === ''
    ? '/'
    : `/${repositoryName}/`;

export default defineConfig({
    base: githubPages ? githubPagesBase : '/',
    plugins: [
        react(),
        ...(!githubPages
            ? [
                  laravel({
                      input: ['resources/js/app.jsx'],
                      refresh: true,
                  }),
              ]
            : []),
    ],
    build: githubPages ? { outDir: 'dist' } : undefined,
    server: {
        watch: {
            ignored: ['**/storage/framework/views/**'],
        },
    },
});
