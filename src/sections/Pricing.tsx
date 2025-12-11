import { Container } from '../components/ui/Container';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Check } from 'lucide-react';
import { SectionReveal } from '../components/ui/SectionReveal';
import { motion } from 'framer-motion';

const plans = [
  {
    name: "Starter",
    price: "Free",
    features: ["1 Project", "5 Sheets", "Basic AI Chat"],
    cta: "Start Free",
    variant: "ghost" as const,
  },
  {
    name: "Pro",
    price: "$29/mo",
    features: ["10 Projects", "Unlimited Sheets", "Advanced Automation", "Priority Support"],
    cta: "Start Trial",
    highlight: true,
    variant: "primary" as const,
  },
  {
    name: "Team",
    price: "Custom",
    features: ["Unlimited Everything", "SSO", "Dedicated Success Manager", "Custom Invoicing"],
    cta: "Contact Sales",
    variant: "secondary" as const,
  }
];

const pulseAnimation = {
  scale: [1.02, 1.05, 1.02],
  transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
};

export function Pricing() {
  return (
    <section className="py-24 relative overflow-hidden" id="pricing">
      <Container>
        <SectionReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
              Simple Pricing for Powerful Automation
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Choose the plan that fits your data needs. No hidden fees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {plans.map((plan, index) => (
              <motion.div 
                key={plan.name} 
                className="relative h-full"
                {...(plan.highlight ? {
                  animate: pulseAnimation
                } : {})}
              >
                {plan.highlight && (
                  <>
                  <div className="absolute top-[-16px] left-0 right-0 flex justify-center z-20">
                    <span className="bg-[#007AFF] text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-[0_0_20px_rgba(0,122,255,0.5)] border border-white/20">
                      Most Popular
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-[#007AFF]/20 blur-xl rounded-2xl -z-10" />
                  </>
                )}
                
                <Card 
                  className={`h-full flex flex-col ${
                    plan.highlight 
                      ? 'border-[#007AFF] shadow-[0_0_40px_-10px_rgba(0,122,255,0.3)] z-10 bg-[#0A0C10]/90 backdrop-blur-xl' 
                      : 'bg-surface/50 border-white/5'
                  }`}
                  hoverEffect={!plan.highlight}
                >
                  <div className="mb-8">
                    <h3 className="text-xl font-semibold mb-2 text-white">{plan.name}</h3>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-white">{plan.price}</span>
                    </div>
                  </div>

                  <ul className="space-y-5 mb-8 flex-1">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-muted-foreground">
                        <Check className="w-5 h-5 text-accent shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button 
                    variant={plan.variant} 
                    className="w-full justify-center"
                  >
                    {plan.cta}
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </SectionReveal>
      </Container>
    </section>
  );
}
