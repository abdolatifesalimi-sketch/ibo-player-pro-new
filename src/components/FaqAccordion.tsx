import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FaqItem } from '../data/faqs';

interface FaqAccordionProps {
  title: string;
  items: FaqItem[];
}

export function FaqAccordion({ title, items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="max-w-[920px] mx-auto">
      <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-8">{title}</h2>
      <div className="space-y-2.5">
        {items.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} className="rounded-lg overflow-hidden">
              <button
                type="button"
                onClick={() => toggle(item.id)}
                aria-expanded={isOpen}
                className="w-full faq-bar-crimson px-5 py-4 flex items-center gap-3.5 text-left transition-colors cursor-pointer"
              >
                <span className="text-white shrink-0" aria-hidden="true">
                  {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </span>
                <span className="text-sm sm:text-[15px] font-semibold text-white">{item.question}</span>
              </button>
              {isOpen && (
                <div className="bg-[#0d0d0d] border border-t-0 border-neutral-800 px-6 py-4 text-sm text-neutral-300 leading-relaxed space-y-2.5">
                  <p>{item.answer}</p>
                  {item.bullets && (
                    <ul className="list-disc pl-5 space-y-1.5 text-neutral-300">
                      {item.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
