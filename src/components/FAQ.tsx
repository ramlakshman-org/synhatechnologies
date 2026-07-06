import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs, getFAQCategories, getFAQsByCategory, type FAQ } from "@/data/faq";

interface FAQItemProps {
  faq: FAQ;
  isOpen: boolean;
  onToggle: () => void;
}

const FAQItem = ({ faq, isOpen, onToggle }: FAQItemProps) => {
  return (
    <div className="border-b border-separator">
      <button
        onClick={onToggle}
        className="w-full text-left py-6 flex items-start justify-between gap-4 hover:text-accent transition-colors group"
        aria-expanded={isOpen}
      >
        <h3 className="font-display text-lg md:text-xl font-semibold pr-4 flex-1">
          {faq.question}
        </h3>
        <span
          className="w-6 h-6 flex items-center justify-center shrink-0 mt-1 transition-transform duration-300"
          style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
          aria-hidden="true"
        >
          <ChevronDown size={20} className="text-muted-foreground group-hover:text-accent transition-colors" />
        </span>
      </button>
      {isOpen && (
        <div className="pb-6 pr-10 animate-fade-in-up">
          <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
        </div>
      )}
    </div>
  );
};

export const FAQSection = () => {
  const [openId, setOpenId] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<FAQ["category"]>("general");

  const categories = getFAQCategories();
  const displayedFAQs = activeCategory === "general" 
    ? faqs.slice(0, 8) 
    : getFAQsByCategory(activeCategory);

  return (
    <section className="container-wide py-24 md:py-32">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-label mb-4 accent-dot inline-block">Frequently Asked Questions</p>
          <h2 className="text-headline mb-6">Got questions?</h2>
          <p className="text-lg text-muted-foreground">
            Find answers to common questions about our services, process, and pricing.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setOpenId(null);
              }}
              className={`px-4 py-2 text-sm capitalize transition-all duration-200 ${
                activeCategory === category
                  ? "bg-foreground text-background"
                  : "border border-separator hover:border-foreground"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* FAQ List */}
        <div className="border-t border-separator">
          {displayedFAQs.map((faq, index) => (
            <FAQItem
              key={index}
              faq={faq}
              isOpen={openId === index}
              onToggle={() => setOpenId(openId === index ? null : index)}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">Still have questions?</p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 text-sm uppercase tracking-widest font-mono border border-foreground px-6 py-3 hover:bg-foreground hover:text-background transition-colors"
          >
            Contact us
          </a>
        </div>
      </div>
    </section>
  );
};
