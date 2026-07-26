import React, { useState } from 'react';
import { FAQ_LIST } from '../data/wrapartData';
import { HelpCircle, ChevronDown, Search } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string>('faq-1');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = FAQ_LIST.filter(
    (item) =>
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="faq" className="py-24 bg-[#0F0F0F] relative border-t border-b border-white/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#B8FF3D] text-xs font-bold uppercase tracking-wider mb-4">
            <HelpCircle className="w-4 h-4" />
            <span>Got Questions? We Have Answers</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white uppercase tracking-tight mb-4">
            FREQUENTLY ASKED <span className="text-[#B8FF3D]">QUESTIONS</span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            Everything you need to know about vehicle wrapping, PPF, window tinting, warranty coverage, and maintenance.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-xl mx-auto mb-10">
          <Search className="w-5 h-5 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions (e.g. warranty, wash, DVLA, PPF)..."
            className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-black border border-white/15 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#B8FF3D] transition-colors"
          />
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="glass-card rounded-2xl border border-white/10 overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setOpenId(isOpen ? '' : faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between space-x-4 cursor-pointer hover:text-[#B8FF3D]"
                >
                  <span className="font-heading font-bold text-base sm:text-lg text-white">
                    {faq.question}
                  </span>
                  <div className={`p-2 rounded-full bg-white/5 text-[#B8FF3D] transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 bg-[#B8FF3D]/20' : ''}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 text-xs sm:text-sm text-zinc-300 leading-relaxed border-t border-white/5 pt-4">
                    <p>{faq.answer}</p>
                    <div className="mt-3 inline-block px-2.5 py-0.5 rounded bg-white/5 text-[10px] text-zinc-400 font-mono">
                      Category: {faq.category}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
