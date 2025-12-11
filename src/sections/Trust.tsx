import { Container } from '../components/ui/Container';
import { SectionReveal } from '../components/ui/SectionReveal';

export function Trust() {
  const features = [
    "SOC2 Compliant (In Progress)",
    "Bank-level AES-256 Encryption",
    "Private Instances Available",
    "No data training on your proprietary metrics"
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />
      
      <Container className="relative z-10">
        <SectionReveal>
          <div className="flex flex-col md:flex-row items-center gap-12 bg-surface/80 backdrop-blur border border-border rounded-3xl p-8 md:p-12">
            <div className="md:w-1/2 space-y-6">
              <h2 className="text-3xl font-bold">Enterprise-Grade Security</h2>
              <p className="text-muted-foreground text-lg">
                Your data is yours. We just help you use it. We adhere to the strictest security standards to keep your information safe.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm font-medium">
                    <div className="w-5 h-5 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center">
                      ✓
                    </div>
                    {feature}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="md:w-1/2 flex justify-center">
              <div className="w-48 h-48 rounded-full bg-surface border border-accent/30 flex items-center justify-center shadow-[0_0_60px_rgba(0,122,255,0.2)] relative">
                <div className="absolute inset-0 rounded-full border border-accent/20 animate-pulse" />
                <svg className="w-20 h-20 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
            </div>
          </div>
        </SectionReveal>
      </Container>
    </section>
  );
}
