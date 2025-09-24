import React from 'react';
import { HelpCircle } from 'lucide-react';

const faqs = [
  {
    q: 'Is the floor plan generation real AI?',
    a: 'The UI is AI-ready. It currently uses mocked images and can be connected to your backend or a third-party API for real generation.'
  },
  {
    q: 'Can I save and revisit my designs?',
    a: 'Yes. The recent generations are saved in your browser and visible in the History sidebar for quick access.'
  },
  {
    q: 'Is this mobile friendly?',
    a: 'Absolutely. The layout is responsive and adapts across mobile, tablet, and desktop.'
  },
  {
    q: 'Do you support custom architectural styles?',
    a: 'You can pick from predefined styles or select custom. When integrated with AI, prompts can be tailored to any style.'
  }
];

const FAQSection: React.FC = () => {
  return (
    <section id="faq" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
      <div className="bg-gradient-to-br from-white to-green-50/50 rounded-3xl border border-green-100 shadow-xl p-6 sm:p-10">
        <div className="flex items-start sm:items-center gap-3 mb-6 sm:mb-8">
          <div className="p-2.5 sm:p-3 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl">
            <HelpCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">FAQs</h2>
            <p className="text-gray-600 text-sm sm:text-base">Answers to common questions about the app.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {faqs.map((item) => (
            <div key={item.q} className="p-5 rounded-2xl bg-white/80 border border-gray-100">
              <p className="font-semibold text-gray-800 mb-1">{item.q}</p>
              <p className="text-sm text-gray-600">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
