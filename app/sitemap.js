import { CATEGORIES } from '@/lib/constants';
import { getAllProductSlugsForSitemap } from '@/lib/data';

export default async function sitemap() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  const staticRoutes = ['', '/about', '/contact'].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
  }));

  const categoryRoutes = CATEGORIES.map((cat) => ({
    url: `${siteUrl}/${cat.slug}`,
    lastModified: new Date(),
  }));

  const products = await getAllProductSlugsForSitemap();
  const productRoutes = products.map((p) => ({
    url: `${siteUrl}/${p.categorySlug}/${p.productSlug}`,
    lastModified: p.updatedAt ? new Date(p.updatedAt) : new Date(),
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
