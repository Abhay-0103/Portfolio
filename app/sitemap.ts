import type { MetadataRoute } from 'next';
import { projects } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/about', '/experience', '/projects', '/contact', ...projects.map((p) => `/projects/${p.slug}`)];
  return paths.map((path) => ({ url: `https://abhaysinghrajput.vercel.app${path}` }));
}
