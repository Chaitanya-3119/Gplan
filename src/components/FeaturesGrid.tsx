import React from 'react';
import { Ruler, Clock, Layers, ShieldCheck, Cloud, Sparkles } from 'lucide-react';

const features = [
  { icon: Ruler, title: 'Precise Controls', desc: 'Dimensions, floors, and per‑floor rooms with sensible defaults.' },
  { icon: Sparkles, title: 'AI‑Ready', desc: 'Plug‑and‑play backend hookup for real plan generation.' },
  { icon: Clock, title: 'Fast Feedback', desc: 'See results in seconds with responsive interactions.' },
  { icon: Layers, title: 'Version History', desc: 'Keep a tidy list of your recent generations for quick recall.' },
  { icon: ShieldCheck, title: 'Privacy First', desc: 'Client‑side by default; connect your own backend securely.' },
  { icon: Cloud, title: 'Deploy Anywhere', desc: 'Vite + React means lightweight builds and easy hosting.' },
];

const FeaturesGrid: React.FC = () => {
  return (
    <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
      <div className="text-center mb-10 sm:mb-12">
        <h2 className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Why Choose Us</h2>
        <p className="text-gray-600 mt-2 text-sm sm:text-base">Modern UX, flexible architecture, and speed that scales with your ideas.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="p-6 rounded-2xl bg-gradient-to-br from-white to-purple-50/40 border border-purple-100 shadow-md hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Icon className="w-5 h-5 text-purple-700" />
              </div>
              <h3 className="font-semibold text-gray-800">{title}</h3>
            </div>
            <p className="text-sm text-gray-600">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesGrid;
