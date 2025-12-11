import { useState } from 'react';
import { Container } from '../components/ui/Container';

export function UseCases() {
  const [activeTab, setActiveTab] = useState(0);
  
  const tabs = [
    {
      title: "RevOps",
      description: "Automate commission calculations and sales forecasting without the spreadsheet sprawl.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Marketing",
      description: "Aggregate campaign data from 5 different CSV exports into one live master sheet.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop"
    },
    {
      title: "Finance",
      description: "Reconcile expenses and categorize transactions using intelligent pattern matching.",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-24 bg-surface/30">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Built for Operations, <br />Loved by Everyone</h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 flex flex-col gap-4">
            {tabs.map((tab, i) => (
              <button
                key={tab.title}
                onClick={() => setActiveTab(i)}
                className={`text-left p-6 rounded-xl border transition-all duration-300 ${
                  activeTab === i 
                    ? 'bg-surface border-accent shadow-[0_0_30px_rgba(0,122,255,0.1)]' 
                    : 'bg-transparent border-transparent hover:bg-surface/50'
                }`}
              >
                <h3 className={`text-xl font-bold mb-2 ${activeTab === i ? 'text-accent' : 'text-white'}`}>
                  {tab.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {tab.description}
                </p>
              </button>
            ))}
          </div>
          
          <div className="lg:col-span-8">
            <div className="relative rounded-2xl border border-border bg-surface overflow-hidden aspect-video shadow-2xl">
              {tabs.map((tab, i) => (
                <div 
                  key={tab.title}
                  className={`absolute inset-0 transition-opacity duration-500 ${activeTab === i ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                >
                  <img 
                    src={tab.image} 
                    alt={tab.title} 
                    className="w-full h-full object-cover opacity-60"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
                  
                  {/* Overlay Content */}
                  <div className="absolute bottom-0 left-0 p-8 z-20">
                     <div className="inline-block px-3 py-1 bg-accent rounded-full text-white text-xs font-bold mb-2">
                       {tab.title} Dashboard
                     </div>
                     <p className="text-white font-medium">Auto-generated via Charty</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
