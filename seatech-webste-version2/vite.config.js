import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: '.',
  base: './',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        courses: resolve(__dirname, 'courses.html'),
        'course-detail': resolve(__dirname, 'course-detail.html'),
        calendar: resolve(__dirname, 'calendar.html'),
        facilities: resolve(__dirname, 'facilities.html'),
        news: resolve(__dirname, 'news.html'),
        'news-detail': resolve(__dirname, 'news-detail.html'),
        contact: resolve(__dirname, 'contact.html'),
        'verify-certificate': resolve(__dirname, 'verify-certificate.html'),
      },
    },
  },
});
