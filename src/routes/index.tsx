import { createRootRoute, createRoute, Outlet } from "@tanstack/react-router";
import { Hero } from '../sections/Hero';
import { LogoBar } from '../sections/LogoBar';
import { Problem } from '../sections/Problem';
import { Solution } from '../sections/Solution';
import { Features } from '../sections/Features';
import { UseCases } from '../sections/UseCases';
import { Trust } from '../sections/Trust';
import { Comparison } from '../sections/Comparison';
import { Pricing } from '../sections/Pricing';
import { FAQ } from '../sections/FAQ';
import { CTA } from '../sections/CTA';
import { Footer } from '../sections/Footer';

// Root layout - wraps all pages
export const rootRoute = createRootRoute({
  component: () => (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-accent/30">
      <Outlet />
    </div>
  ),
});

// Home page
export const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <>
      <a href="https://bonniebuilds.com" className='h-10 bg-accent-foreground p-2 flex items-center justify-center'>
        <p className='text-accent'>Fully Automated Bonnie build demo. Click to learn more</p>
      </a>
      <nav className="fixed top-14 left-1/2 -translate-x-1/2 z-50 animate-fade-in w-[90%] max-w-md md:max-w-xl">
        <div className="glass rounded-full px-6 py-3 flex items-center justify-between shadow-lg shadow-black/20 border border-white/10 backdrop-blur-md bg-black/50">
          <div className="font-bold text-lg tracking-tight flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-[#007AFF] shadow-[0_0_10px_#007AFF]" />
            Charty
          </div>
          <div className="hidden md:flex gap-6 text-sm font-medium text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Features</a>
            <a href="#" className="hover:text-white transition-colors">Use Cases</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </div>
          <button className="bg-white text-black text-sm font-medium px-5 py-2 rounded-full hover:bg-gray-100 hover:scale-105 transition-all shadow-[0_0_15px_rgba(255,255,255,0.2)]">
            Start Free
          </button>
        </div>
      </nav>

      <main>
        <Hero />
        <Problem />
        <Solution />
        <Features />
        <UseCases />
        <Trust />
        <Comparison />
        <Pricing />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </>
  ),
});

export const routeTree = rootRoute.addChildren([indexRoute]);
