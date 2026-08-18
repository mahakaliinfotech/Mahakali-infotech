import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getAllCategories } from '@/lib/data';

export default async function SiteLayout({ children }) {
  // Fetch active categories (onlyActive = true)
  const categories = await getAllCategories(true);

  return (
    <>
      <Header categories={categories} />
      <main>{children}</main>
      <Footer categories={categories} />
    </>
  );
}
