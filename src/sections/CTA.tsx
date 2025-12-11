import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { SectionReveal } from '../components/ui/SectionReveal';

export function CTA() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-full max-w-3xl h-full max-h-[500px] bg-glow-blob opacity-60 blur-3xl rounded-full" />
      </div>
      
      {/* Starfield simulation (simple dots) */}
      <div className="absolute inset-0 opacity-20" style={{ 
        backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', 
        backgroundSize: '50px 50px' 
      }} />

      <Container className="relative z-10 text-center">
        <SectionReveal>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight leading-tight">
            Stop wrestling with data. <br />
            <span className="text-gradient-blue">Start mastering it.</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Join thousands of operations pros saving 10+ hours a week.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Button variant="primary" size="lg" className="h-14 px-10 text-lg shadow-[0_0_30px_rgba(0,122,255,0.4)] hover:shadow-[0_0_50px_rgba(0,122,255,0.6)]">
              Start Your Free Trial
            </Button>
          </div>
          
          <p className="text-sm text-muted-foreground opacity-60">
            No credit card required • Setup in 2 minutes
          </p>
        </SectionReveal>
      </Container>
    </section>
  );
}
