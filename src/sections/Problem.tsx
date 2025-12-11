import { Container } from '../components/ui/Container';
import { Card } from '../components/ui/Card';
import { AlertCircle, Database, Clock } from 'lucide-react';
import { SectionReveal } from '../components/ui/SectionReveal';
import { motion } from 'framer-motion';

export function Problem() {
  const problems = [
    {
      title: "Formula Fatigue",
      description: "Wasting hours fixing broken VLOOKUPs and #REF! errors.",
      icon: <AlertCircle className="w-6 h-6 text-red-500" />
    },
    {
      title: "Siloed Data",
      description: "Copy-pasting between CSVs, Excel, and Sheets manually.",
      icon: <Database className="w-6 h-6 text-orange-500" />
    },
    {
      title: "Stale Insights",
      description: "By the time you build the report, the data is already old.",
      icon: <Clock className="w-6 h-6 text-yellow-500" />
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-[#050505]">
       {/* Background accent */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-red-900/10 blur-[100px] rounded-full -z-10" />

      <Container>
        <SectionReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Is your team drowning in <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">data drudgery?</span></h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
              Stop spending 80% of your time cleaning data and only 20% analyzing it.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {problems.map((problem, i) => (
              <motion.div
                key={problem.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + (i * 0.2), duration: 0.5 }}
                className="h-full"
              >
                <Card className="bg-[#0A0C10]/50 backdrop-blur-sm border-white/5 hover:border-red-500/20 hover:bg-[#0A0C10] hover:shadow-[0_0_30px_-10px_rgba(239,68,68,0.1)] transition-all duration-300 h-full group">
                  <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    {problem.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">{problem.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{problem.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </SectionReveal>
      </Container>
    </section>
  );
}
