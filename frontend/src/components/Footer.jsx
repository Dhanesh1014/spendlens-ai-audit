import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-20">
      
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16">

          {/* Left */}
          <div>
            <div className="flex items-center gap-3">

              <div className="bg-blue-700 text-white font-bold w-10 h-10 flex items-center justify-center">
                SL
              </div>

              <div>
                <h2 className="font-black text-2xl">
                  SpendLens
                </h2>

                <p className="text-xs tracking-[4px] text-gray-400 uppercase">
                  by Credex
                </p>
              </div>
            </div>

            <p className="mt-8 text-gray-400 text-lg max-w-lg leading-relaxed">
              AI spend intelligence for modern startups. Discover waste, benchmark usage, and optimize your SaaS stack instantly.
            </p>
          </div>

          {/* Right */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-10">

            <div>
              <h3 className="font-bold text-lg mb-6">
                Product
              </h3>

              <ul className="space-y-4 text-gray-400">
                <li>Features</li>
                <li>Pricing</li>
                <li>Audits</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-6">
                Company
              </h3>

              <ul className="space-y-4 text-gray-400">
                <li>About</li>
                <li>Careers</li>
                <li>Contact</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-6">
                Legal
              </h3>

              <ul className="space-y-4 text-gray-400">
                <li>Privacy</li>
                <li>Terms</li>
                <li>Security</li>
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-20 pt-10 flex flex-col md:flex-row justify-between gap-6 text-gray-500">

          <p>
            © 2026 SpendLens by Credex. All rights reserved.
          </p>

          <p>
            Built with React + Django
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;