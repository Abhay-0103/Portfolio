import type { NextConfig } from 'next';

const config: NextConfig = {
  // Keep links to the old static pages working.
  async redirects() {
    return ['about', 'projects', 'contact'].map((page) => ({ source: `/${page}.html`, destination: `/${page}`, permanent: true }))
      .concat({ source: '/index.html', destination: '/', permanent: true });
  },
};

export default config;
