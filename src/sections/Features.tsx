import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { DataFunnelDiagram } from '../components/ui/Visuals';
import { SectionReveal } from '../components/ui/SectionReveal';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';

export function Features() {
  return (
    <div className="space-y-32 py-32">
      {/* Feature 1: Natural Language Analysis */}
      <section>
        <Container>
          <SectionReveal>
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2 space-y-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium border border-accent/20">
                  <span>✨ Natural Language Analysis</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
                  Deep Insights, <br />
                  <span className="text-white">Zero Formulas</span>
                </h2>
                <p className="text-lg text-muted-foreground">
                  Ask complex questions and get instant visualizations. Charty understands your business context.
                </p>
                <ul className="space-y-4">
                  {[
                    "Identify trends, outliers, and correlations instantly.",
                    "Generate pivot tables and charts with a single prompt.",
                    "Export insights to slides or reports automatically."
                  ].map((item, i) => (
                    <motion.li 
                      key={item} 
                      className="flex items-start gap-3"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + (i * 0.1), duration: 0.5 }}
                    >
                      <div className="w-6 h-6 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mt-0.5 border border-green-500/30">
                        <Check className="w-4 h-4" />
                      </div>
                      <span className="text-muted-foreground">{item}</span>
                    </motion.li>
                  ))}
                </ul>
                <Button variant="outline">Explore Analytics</Button>
              </div>
              
              <div className="lg:w-1/2">
                <div className="relative rounded-2xl border border-border bg-surface/50 backdrop-blur overflow-hidden shadow-2xl aspect-square lg:aspect-[4/3]">
                  {/* Chat Interface Mockup */}
                  <div className="absolute inset-0 flex flex-col p-6">
                    <div className="flex-1 space-y-4">
                      <div className="flex justify-end">
                        <div className="bg-accent text-white px-4 py-2 rounded-2xl rounded-tr-sm max-w-[80%]">
                          Show me top 5 churning customers
                        </div>
                      </div>
                      <div className="flex justify-start">
                        <div className="bg-muted text-white px-4 py-2 rounded-2xl rounded-tl-sm max-w-[90%] shadow-lg border border-border">
                          <p className="mb-2 text-sm text-muted-foreground">I found 5 customers with high churn risk based on recent activity:</p>
                          {/* Table Mockup */}
                          <div className="bg-background rounded overflow-hidden text-sm">
                            <div className="grid grid-cols-3 bg-black/20 p-2 font-medium text-xs text-muted-foreground">
                              <div>Customer</div>
                              <div>Risk Score</div>
                              <div>LTV</div>
                            </div>
                            {[
                              {n: "Acme Corp", s: "98%", l: "$12k"},
                              {n: "GlobalTech", s: "94%", l: "$45k"},
                              {n: "Stark Ind", s: "91%", l: "$82k"},
                              {n: "Wayne Ent", s: "88%", l: "$15k"},
                              {n: "Cyberdyne", s: "85%", l: "$28k"},
                            ].map((r, k) => (
                              <div key={r.n} className="grid grid-cols-3 p-2 border-t border-white/5 text-xs">
                                <div>{r.n}</div>
                                <div className="text-red-400">{r.s}</div>
                                <div>{r.l}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Input area */}
                    <div className="mt-4 pt-4 border-t border-border flex gap-2">
                      <div className="flex-1 h-10 bg-background rounded-full border border-border" />
                      <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">↑</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SectionReveal>
        </Container>
      </section>

      {/* Feature 2: Data Funnel */}
      <section className="relative">
        <Container>
          <SectionReveal>
            <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
              <div className="lg:w-1/2 space-y-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium">
                  <span>🚀 The Ultimate Data Funnel</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
                  Stop Manual Entry. <br />
                  <span className="text-gradient-blue">Automate Everything.</span>
                </h2>
                <p className="text-lg text-muted-foreground">
                  Let Charty extract, clean, and format data for you.
                </p>
                <ul className="space-y-4">
                  {[
                    "Auto-extract data from emails or PDFs directly into Sheets.",
                    "Clean messy formatting and normalize dates/currencies.",
                    "Enrich leads with web data automatically."
                  ].map((item, i) => (
                    <motion.li 
                      key={item} 
                      className="flex items-start gap-3"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + (i * 0.1), duration: 0.5 }}
                    >
                      <div className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-500 flex items-center justify-center mt-0.5">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <span className="text-muted-foreground">{item}</span>
                    </motion.li>
                  ))}
                </ul>
                <Button variant="primary">Start Automating</Button>
              </div>
              
              <div className="lg:w-1/2">
                <div className="relative rounded-2xl border border-border bg-surface/50 backdrop-blur overflow-hidden shadow-2xl aspect-square lg:aspect-[4/3] flex items-center justify-center p-8">
                   <DataFunnelDiagram />
                </div>
              </div>
            </div>
          </SectionReveal>
        </Container>
      </section>
    </div>
  );
}
