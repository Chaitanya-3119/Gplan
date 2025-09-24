import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-gradient-to-br from-white to-pink-50/60 rounded-3xl border border-pink-100 shadow-xl p-6 sm:p-8">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Get in touch</h3>
          <p className="text-sm text-gray-600 mb-6">Questions, feedback, or partnerships? We’d love to hear from you.</p>
          <ul className="space-y-3 text-sm text-gray-700">
            <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-pink-600" /> hello@floorplan.ai</li>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-pink-600" /> +1 (555) 555‑1212</li>
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-pink-600" /> Silicon Valley, CA</li>
          </ul>
        </div>
        <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-200 shadow-xl p-6 sm:p-8">
          <form onSubmit={(e) => e.preventDefault()} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input type="text" className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-white/80" placeholder="Your name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-white/80" placeholder="you@example.com" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-white/80" rows={4} placeholder="How can we help?" />
            </div>
            <div className="sm:col-span-2 flex justify-end">
              <button className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-white bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 font-semibold">
                <Send className="w-4 h-4" /> Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
