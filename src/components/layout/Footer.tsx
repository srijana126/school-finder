import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white">
                School<span className="text-blue-400">Finder</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Helping parents make informed decisions about their children&apos;s education through data-driven insights and community reviews.
            </p>
          </div>

          {/* Discover */}
          <div>
            <h3 className="text-white font-semibold mb-4">Discover</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/schools" className="hover:text-blue-400 transition-colors">Find Schools</Link></li>
              <li><Link href="/schools?sort=rating" className="hover:text-blue-400 transition-colors">Top Rated Schools</Link></li>
              <li><Link href="/schools?sort=nearby" className="hover:text-blue-400 transition-colors">Schools Near Me</Link></li>
            </ul>
          </div>

          {/* Tools */}
          <div>
            <h3 className="text-white font-semibold mb-4">Tools</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/assessment" className="hover:text-blue-400 transition-colors">Student Assessment</Link></li>
              <li><Link href="/reviews" className="hover:text-blue-400 transition-colors">Parent Reviews</Link></li>
              <li><Link href="/schools/compare" className="hover:text-blue-400 transition-colors">Compare Schools</Link></li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-white font-semibold mb-4">About</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-blue-400 transition-colors">How It Works</Link></li>
              <li><Link href="/about#privacy" className="hover:text-blue-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/about#contact" className="hover:text-blue-400 transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} SchoolFinder. All rights reserved.
          </p>
          <p className="text-sm text-slate-500">
            Empowering parents with knowledge 🎓
          </p>
        </div>
      </div>
    </footer>
  );
}
