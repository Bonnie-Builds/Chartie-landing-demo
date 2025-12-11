import { Container } from '../components/ui/Container';
import { AgentOrchestrationDiagram } from '../components/ui/Visuals';
import { SectionReveal } from '../components/ui/SectionReveal';
import { motion } from 'framer-motion';
import { Link2, MessageSquare, Zap } from 'lucide-react';

export function Solution() {
  const steps = [
    {
      step: "01",
      title: "Connect",
      description: "Sync Google Sheets, Excel, or CSVs instantly.",
      icon: <Link2 className="w-10 h-10 text-blue-500" />
    },
    {
      step: "02",
      title: "Chat",
      description: "Ask questions in plain English. No SQL or formulas needed.",
      icon: <MessageSquare className="w-10 h-10 text-blue-500" />
    },
    {
      step: "03",
      title: "Automate",
      description: "Set up workflows that run in the background.",
      icon: <Zap className="w-10 h-10 text-blue-500" />
    }
  ];

  return (
    <section className="py-24 bg-[#050505] border-y border-border">
      <Container>
        <SectionReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Turn Static Sheets into <br /><span className="text-blue-500 bg-clip-text text-transparent bg-gradient-to-b from-blue-400 to-blue-600">Active Intelligence</span></h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Charty connects your data sources and gives you an AI analyst available 24/7.
            </p>
          </div>

          <div className="flex flex-col gap-12">
              {/* Centerpiece Visual */}
              <div className="w-full max-w-4xl mx-auto h-[400px]">
                  <AgentOrchestrationDiagram />
              </div>

              <div className="grid md:grid-cols-3 gap-8 relative mt-16">
              {/* Connecting line (desktop only) */}
              <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent z-0" />

              {steps.map((item, i) => (
                  <motion.div 
                    key={item.title} 
                    className="relative z-10 flex flex-col items-center text-center group"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + (i * 0.2), duration: 0.5 }}
                  >
                  <div className="w-24 h-24 rounded-3xl bg-[#0F1116] border border-white/10 flex items-center justify-center shadow-2xl mb-8 relative transition-all duration-300 group-hover:border-blue-500/30 group-hover:scale-105 group-hover:shadow-[0_0_30px_-5px_rgba(0,122,255,0.3)]">
                      <div className="absolute inset-0 bg-blue-500/5 rounded-3xl group-hover:bg-blue-500/10 transition-colors" />
                      <span className="relative z-10 group-hover:scale-110 transition-transform duration-300 filter drop-shadow-lg">{item.icon}</span>
                      <div className="absolute -top-4 -right-4 w-10 h-10 rounded-xl bg-[#007AFF] text-white flex items-center justify-center font-bold text-sm shadow-lg border border-white/10 rotate-3 group-hover:rotate-6 transition-transform">
                      {item.step}
                      </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">{item.title}</h3>
                  <p className="text-gray-400 max-w-xs leading-relaxed">{item.description}</p>
                  </motion.div>
              ))}
              </div>
          </div>
        </SectionReveal>
      </Container>
    </section>
  );
}
