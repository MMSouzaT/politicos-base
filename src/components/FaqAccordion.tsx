"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FaqItem } from "@/data/faq";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-navy-950/8 rounded-2xl border border-navy-950/8 bg-white shadow-card">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.pergunta}>
            <h3>
              <button
                type="button"
                onClick={() => setOpenIndex(open ? null : index)}
                aria-expanded={open}
                aria-controls={`faq-panel-${index}`}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-display text-base font-semibold text-navy-950">
                  {item.pergunta}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-gold-600 transition-transform ${
                    open ? "rotate-180" : ""
                  }`}
                />
              </button>
            </h3>
            <div
              id={`faq-panel-${index}`}
              role="region"
              hidden={!open}
              className="px-6 pb-5 text-sm leading-relaxed text-navy-700/85"
            >
              {item.resposta}
            </div>
          </div>
        );
      })}
    </div>
  );
}
