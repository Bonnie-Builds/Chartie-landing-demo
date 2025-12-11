import React from 'react';
import { Container } from '../components/ui/Container';
import { Twitter, Github, Linkedin, BarChart2 } from 'lucide-react';

export function Footer() {
  const links = {
    Product: ["Features", "Pricing", "Integrations", "Changelog"],
    Company: ["About", "Blog", "Careers", "Contact"],
    Resources: ["Documentation", "Guides", "API Reference", "Status"],
    Legal: ["Privacy Policy", "Terms of Service", "Security", "DPA"],
  };

  return (
    <footer className="py-16 border-t border-white/5 bg-[#050505] text-sm">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
                <BarChart2 className="w-5 h-5 text-black" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">Charty</span>
            </div>
            <p className="text-gray-500 max-w-xs mb-6 leading-relaxed">
              Turn static sheets into active intelligence. 
              The AI-powered data analyst for modern operations teams.
            </p>
          </div>
          
          {Object.entries(links).map(([category, items]) => (
            <div key={category} className="col-span-1">
              <h4 className="font-semibold text-white mb-4">{category}</h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-500 hover:text-white transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-600">
            © 2025 Charty. All rights reserved.
          </div>
          
          <div className="flex gap-6">
            <a href="#" className="text-muted-foreground hover:text-white transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-white transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-white transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
