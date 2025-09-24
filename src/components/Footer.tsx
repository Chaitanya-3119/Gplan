import React from 'react';
import { Shield, FileText, Mail, Github, Twitter, Linkedin, Send } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-50 to-purple-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h4 className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">AI Floor Plan Generator</h4>
            <p className="text-sm text-gray-600 mt-2">From idea to floor plan in minutes. Built with React, TypeScript, and Tailwind.</p>
            <div className="flex items-center gap-3 mt-4">
              <a href="#" aria-label="GitHub" className="p-2 rounded-lg bg-white border border-gray-200 hover:bg-gray-50">
                <Github className="w-4 h-4 text-gray-700" />
              </a>
              <a href="#" aria-label="Twitter" className="p-2 rounded-lg bg-white border border-gray-200 hover:bg-gray-50">
                <Twitter className="w-4 h-4 text-blue-500" />
              </a>
              <a href="#" aria-label="LinkedIn" className="p-2 rounded-lg bg-white border border-gray-200 hover:bg-gray-50">
                <Linkedin className="w-4 h-4 text-blue-700" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h5 className="font-semibold text-gray-800 mb-3">Product</h5>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#design" className="hover:text-blue-600">Generate Plan</a></li>
              <li><a href="#features" className="hover:text-blue-600">Features</a></li>
              <li><a href="#faq" className="hover:text-blue-600">FAQs</a></li>
              <li><a href="#about" className="hover:text-blue-600">About</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h5 className="font-semibold text-gray-800 mb-3">Legal</h5>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#" className="flex items-center gap-1 hover:text-blue-600"><Shield className="w-4 h-4" /> Privacy</a></li>
              <li><a href="#" className="flex items-center gap-1 hover:text-blue-600"><FileText className="w-4 h-4" /> Terms</a></li>
              <li><a href="#contact" className="flex items-center gap-1 hover:text-blue-600"><Mail className="w-4 h-4" /> Contact</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h5 className="font-semibold text-gray-800 mb-3">Stay in the loop</h5>
            <p className="text-sm text-gray-600 mb-3">Get product updates and early access invites.</p>
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
              <input type="email" className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-white/80" placeholder="you@example.com" />
              <button className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-white bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 font-semibold">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-sm text-gray-600">© 2025 AI Floor Plan Generator. All rights reserved.</p>
          <div className="text-xs text-gray-500">Made with ❤️ using React, TypeScript, and Tailwind CSS.</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;