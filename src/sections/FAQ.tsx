import React, { useState } from 'react';
import { Container } from '../components/ui/Container';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  { 
    q: "Do I need to know SQL?", 
    a: "No, absolutely not. Charty is built for plain English. You can ask questions like \"Show me revenue by region\" or \"Calculate week-over-week growth\" and get instant answers without writing a single line of code." 
  },
  { 
    q: "Is my data used for training?", 
    a: "No. Your data is yours. We do not use your proprietary data to train our public models. We use enterprise-grade encryption and strict privacy controls to ensure your information remains secure and private." 
  },
  { 
    q: "Does it work with Excel?", 
    a: "Yes! While we started with Google Sheets, Charty now seamlessly integrates with Microsoft Excel and CSV files. You can upload files directly or connect your OneDrive for real-time syncing." 
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24" id="faq">
      <Container className="max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gradient">
            Frequently Asked Questions
          </h2>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div 
              key={i} 
              className={`border border-border rounded-xl bg-surface/50 overflow-hidden transition-colors duration-300 ${openIndex === i ? 'border-accent/50 bg-surface' : 'hover:border-white/20'}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex justify-between items-center w-full p-6 text-left"
              >
                <span className="font-medium text-lg text-white">{faq.q}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${openIndex === i ? 'rotate-180 text-accent' : ''}`} 
                />
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 text-muted-foreground leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
