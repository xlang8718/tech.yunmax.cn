// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages 自定义域名部署：https://tech.yunmax.cn
// 若改为 <user>.github.io/<repo> 形式，请设置 base: '/<repo>'
export default defineConfig({
  site: 'https://tech.yunmax.cn',
  base: '/',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  integrations: [sitemap()],
});
