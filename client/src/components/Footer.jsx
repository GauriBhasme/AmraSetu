import React from "react";

function Footer() {
  return (
    <footer className="bg-neutral-900 dark:bg-neutral-950 border-t border-orange-600 dark:border-neutral-900 text-gray-400 dark:text-neutral-500 py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 mb-12">
          {/* Column 1 - Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-3 text-white">
              <div className="bg-orange-600 p-2 rounded-xl">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-xl font-black tracking-tight">
                Amra<span className="text-orange-500">Setu</span>
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              AmraSetu is an all-in-one smart portal built to make government welfare schemes transparent, straightforward, and instantly accessible to every single citizen across our nation.
            </p>
            <div className="flex space-x-4">
              <span className="text-gray-500 hover:text-white transition cursor-pointer">🔵</span>
              <span className="text-gray-500 hover:text-white transition cursor-pointer">🐦</span>
              <span className="text-gray-500 hover:text-white transition cursor-pointer">💻</span>
            </div>
          </div>

          {/* Column 2 - Link Category */}
          <div className="lg:col-span-3 lg:col-start-6 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">
              Support & Help
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#" className="hover:text-white transition">Toll-free Helpdesk</a></li>
              <li><a href="#" className="hover:text-white transition">Aadhaar Card Link Guide</a></li>
              <li><a href="#" className="hover:text-white transition">Direct Benefit (DBT) Help</a></li>
              <li><a href="#" className="hover:text-white transition">Submit Grievance</a></li>
            </ul>
          </div>

          {/* Column 3 - Official Portals */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">
              Official Portals
            </h4>
            <ul className="space-y-2.5 text-sm font-medium">
              <li><a href="#" className="hover:text-white transition">Digital India Portal ↗</a></li>
              <li><a href="#" className="hover:text-white transition">National Scholarship Portal ↗</a></li>
              <li><a href="#" className="hover:text-white transition">MyGov Welfare Initiatives ↗</a></li>
              <li><a href="#" className="hover:text-white transition">Ministry of Finance ↗</a></li>
            </ul>
          </div>
        </div>

        {/* Footer Line & Disclaimer */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4 text-center md:text-left">
          <div className="space-y-1">
            <p>© {new Date().getFullYear()} AmraSetu Initiative. Managed by Department of Public Welfare & Technology.</p>
            <p className="text-gray-600">Disclaimer: All official policy listings and terms are subject to changes based on official government gazettes.</p>
          </div>
          <div className="flex space-x-4">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:underline">Terms of Service</a>
            <span>•</span>
            <a href="#" className="hover:underline">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
