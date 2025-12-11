import { Container } from '../components/ui/Container';
import { Badge } from '../components/ui/Badge';

export function LogoBar() {
  const logos = ["TechCorp", "GrowthCo", "FinServe", "LogisticsOne", "ScaleUp"];
  
  return (
    <section className="py-12 border-y border-border bg-black/50 backdrop-blur-sm">
      <Container>
        <div className="flex flex-col items-center justify-center gap-6">
          <div className="flex items-center gap-3">
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
              Powering operations at
            </p>
            <Badge variant="accent" className="bg-blue-500/10 text-blue-400 border-blue-500/20">
              10M+ Rows Processed
            </Badge>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70">
            {logos.map((logo) => (
              <div key={logo} className="text-xl md:text-2xl font-bold text-muted-foreground flex items-center gap-2 group cursor-default">
                 {/* Simple geometric logo placeholder */}
                <div className="w-8 h-8 rounded bg-muted-foreground/20 group-hover:bg-accent group-hover:shadow-[0_0_15px_rgba(0,122,255,0.5)] transition-all duration-300" />
                <span className="group-hover:text-white transition-colors duration-300">{logo}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
