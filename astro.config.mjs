import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ptos.dev',
  output: 'static',
  base: '/',
  redirects: { '/projects/libcmini/': '/projects/pt-libc/' },
});
