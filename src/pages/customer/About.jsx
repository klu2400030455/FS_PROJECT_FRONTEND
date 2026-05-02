import { Link } from 'react-router-dom';
import { ArrowLeft, Globe, Heart, ShieldCheck, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-16 px-6">
      <div className="max-w-4xl mx-auto">
        
        <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-orange-500 dark:text-gray-400 dark:hover:text-yellow-400 font-medium mb-10 transition">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        {/* Hero Area */}
        <div className="text-center mb-16">
          <div className="w-20 h-20 bg-orange-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
            <Globe className="w-10 h-10 text-orange-600 dark:text-yellow-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
            Preserving Heritage,<br />Empowering Artisans
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            We connect tribal artisans directly with customers worldwide, ensuring cultural preservation and sustainable livelihoods through authentic handcrafted products.
          </p>
        </div>

        {/* Content Blocks */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm text-center">
            <ShieldCheck className="w-10 h-10 text-orange-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Authenticity First</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">Every piece is verified by cultural consultants to ensure it represents true tribal heritage.</p>
          </div>
          <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm text-center">
            <Heart className="w-10 h-10 text-orange-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Fair Compensation</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">Zero middlemen. Our artisans earn what they deserve, building sustainable communities.</p>
          </div>
          <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm text-center">
            <Users className="w-10 h-10 text-orange-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Direct Connection</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">Know who made your product and learn the centuries-old stories behind their craft.</p>
          </div>
        </div>

        {/* Text Section */}
        <div className="bg-white dark:bg-gray-900 p-10 md:p-14 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm prose dark:prose-invert max-w-none">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Our Story</h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-6">
            Tribal Crafts was born from a simple observation: some of the world's most beautiful and culturally significant crafts were being lost because artisans couldn't reach a broader market. Middlemen were taking the lion's share of profits, forcing skilled creators to abandon their heritage for unskilled labor.
          </p>
          <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-10">
            We built this platform to change that. By providing a direct digital storefront, we empower artisans to share their work with the world on their own terms.
          </p>
          
          <div className="text-center pt-8 border-t border-gray-100 dark:border-gray-800">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Want to partner with us?</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-8">We're always looking for cultural consultants and community leaders.</p>
            <Link to="/contact">
              <button className="bg-gray-900 hover:bg-black dark:bg-white dark:hover:bg-gray-200 text-white dark:text-black font-bold px-8 py-3.5 rounded-full shadow-sm transition-all">
                Get in Touch
              </button>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
