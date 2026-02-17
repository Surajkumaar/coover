import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900">
      {/* Promise Bar */}
      <div className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-[1400px] mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="font-bold text-sm text-gray-900 dark:text-white">OUR PROMISE</div>
            <div className="flex flex-wrap items-center gap-8">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm text-gray-700 dark:text-gray-300">No Cost EMI Available*</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span className="text-sm text-gray-700 dark:text-gray-300">Easy Returns*</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span className="text-sm text-gray-700 dark:text-gray-300">1 million+ happy Customers</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-[1400px] mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Support */}
          <div>
            <h4 className="font-bold mb-4 text-sm text-gray-900 dark:text-white">SUPPORT</h4>
            <ul className="space-y-2.5">
              <li><a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Contact our Stores</a></li>
              <li><a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Delivery</a></li>
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h4 className="font-bold mb-4 text-sm text-gray-900 dark:text-white">OUR SERVICES</h4>
            <ul className="space-y-2.5">
              <li><a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Decathlon for Schools</a></li>
              <li><a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Decathlon for Corporates</a></li>
              <li><a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Decathlon for Sport Clubs</a></li>
              <li><a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Decathlon Gift Cards</a></li>
              <li><a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Affiliate Program</a></li>
              <li><a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Decathlon Second Life</a></li>
              <li><a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Decathlon Buy Back</a></li>
              <li><a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Installation & Assembly Services</a></li>
            </ul>
          </div>

          {/* About Us */}
          <div>
            <h4 className="font-bold mb-4 text-sm text-gray-900 dark:text-white">ABOUT US</h4>
            <ul className="space-y-2.5">
              <li><a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Who we are</a></li>
              <li><a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Careers</a></li>
              <li><a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Made In India</a></li>
              <li><a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Social Initiatives</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold mb-4 text-sm text-gray-900 dark:text-white">LEGAL</h4>
            <ul className="space-y-2.5">
              <li><a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Return Policy</a></li>
              <li><a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Terms and Conditions</a></li>
              <li><a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* App & Social - Takes 2 columns */}
          <div className="lg:col-span-2">
            <div className="mb-8">
              <h4 className="font-bold mb-4 text-sm text-gray-900 dark:text-white">EXPERIENCE DECATHLON APP ON MOBILE</h4>
              <div className="flex gap-3">
                <a href="#" className="inline-block">
                  <div className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-800 transition-colors">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                    </svg>
                    <div className="text-left">
                      <div className="text-[10px]">GET IT ON</div>
                      <div className="text-sm font-semibold">Google Play</div>
                    </div>
                  </div>
                </a>
                <a href="#" className="inline-block">
                  <div className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-800 transition-colors">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z" />
                    </svg>
                    <div className="text-left">
                      <div className="text-[10px]">Download on the</div>
                      <div className="text-sm font-semibold">App Store</div>
                    </div>
                  </div>
                </a>
              </div>
            </div>

            <div className="mb-8">
              <h4 className="font-bold mb-4 text-sm text-gray-900 dark:text-white">FOLLOW US</h4>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 bg-blue-600 text-white rounded flex items-center justify-center hover:bg-blue-700 transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-black text-white rounded flex items-center justify-center hover:bg-gray-800 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600 text-white rounded flex items-center justify-center hover:opacity-90 transition-opacity">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-red-600 text-white rounded flex items-center justify-center hover:bg-red-700 transition-colors">
                  <Youtube className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-yellow-400 text-gray-900 rounded flex items-center justify-center hover:bg-yellow-500 transition-colors font-bold text-lg">
                  D
                </a>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="font-bold mb-3 text-sm text-gray-900 dark:text-white">SPORT ADVICE FOR YOU</h4>
              <a href="#" className="text-sm text-blue-600 hover:text-blue-700 hover:underline">blog.decathlon.in</a>
            </div>

            <div>
              <h4 className="font-bold mb-3 text-sm text-gray-900 dark:text-white">EXPLORE SPORTS EVENTS NEAR YOU</h4>
              <a href="#" className="text-sm text-blue-600 hover:text-blue-700 hover:underline">play.decathlon.in</a>
            </div>
          </div>
        </div>
      </div>

      {/* Payment & Security */}
      <div className="border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-[1400px] mx-auto px-4 py-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span className="text-xs font-bold text-gray-900 dark:text-white">100% SECURE TRANSACTION</span>
              </div>
              <span className="text-xs text-gray-600 dark:text-gray-400">Secure SSL encryption</span>
              <div className="flex flex-wrap gap-2">
                <div className="bg-blue-600 text-white text-[10px] font-semibold px-2.5 py-1 rounded">PAYTM</div>
                <div className="bg-green-600 text-white text-[10px] font-semibold px-2.5 py-1 rounded">CREDIT CARD</div>
                <div className="bg-purple-600 text-white text-[10px] font-semibold px-2.5 py-1 rounded">UPI</div>
                <div className="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-[10px] font-semibold px-2.5 py-1 rounded">NET BANKING</div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <a href="#" className="text-xs text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">Site Map</a>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-600 dark:text-gray-400">DECATHLON is present in</span>
                <span className="border border-gray-300 dark:border-gray-600 text-xs font-bold text-gray-900 dark:text-white px-3 py-1 rounded">46 Countries</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-gray-50 dark:bg-gray-800 py-4 text-center">
        <p className="text-xs text-gray-600 dark:text-gray-400">
          © 2025 Decathlon Sports India Pvt Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
