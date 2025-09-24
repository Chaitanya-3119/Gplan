import React from 'react';
import { Sparkles, Target, Users } from 'lucide-react';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
      <div className="bg-gradient-to-br from-white to-blue-50/50 rounded-3xl border border-blue-100 shadow-xl p-6 sm:p-10">
        <div className="flex items-start sm:items-center gap-3 mb-6 sm:mb-8">
          <div className="p-2.5 sm:p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl">
            <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">About Us</h2>
            <p className="text-gray-600 text-sm sm:text-base">We are building the fastest way to go from idea to livable floor plan.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-white/80 border border-gray-100">
            <div className="flex items-center gap-2 mb-2 text-blue-700 font-semibold">
              <Target className="w-5 h-5" />
              <span>Our Mission</span>
            </div>
            <p className="text-sm text-gray-600">Democratize architectural design by making smart planning accessible to everyone with delightful, AI-assisted tools.</p>
          </div>
          <div className="p-5 rounded-2xl bg-white/80 border border-gray-100">
            <div className="flex items-center gap-2 mb-2 text-purple-700 font-semibold">
              <Sparkles className="w-5 h-5" />
              <span>What We Do</span>
            </div>
            <p className="text-sm text-gray-600">Convert your requirements into optimized floor plans, while providing simple controls for customization and iteration.</p>
          </div>
          <div className="p-5 rounded-2xl bg-white/80 border border-gray-100">
            <div className="flex items-center gap-2 mb-2 text-pink-700 font-semibold">
              <Users className="w-5 h-5" />
              <span>Who It's For</span>
            </div>
            <p className="text-sm text-gray-600">Homeowners, architects, builders, and real-estate teams who value speed, collaboration, and clarity.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
