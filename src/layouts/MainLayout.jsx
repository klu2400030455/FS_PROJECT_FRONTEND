import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

/**
 * MainLayout
 * Wraps public-facing pages with the shared Navbar and Footer.
 * Usage:
 *   <MainLayout>
 *     <YourPage />
 *   </MainLayout>
 *
 * Or via React Router's nested layout pattern:
 *   <Route element={<MainLayout />}>
 *     <Route path="/" element={<Home />} />
 *     ...
 *   </Route>
 */
export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Navbar />

      {/* pt-16 offsets the fixed navbar height */}
      <main className="flex-1 pt-16">
        {children}
      </main>

      <Footer />
    </div>
  );
}
