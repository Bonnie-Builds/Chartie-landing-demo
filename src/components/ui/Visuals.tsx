import { motion } from "framer-motion";
import { Icons } from "./Icons";

export const DataFunnelDiagram = () => {
  return (
    <div className="relative w-full h-full min-h-[300px] flex items-center justify-center overflow-hidden bg-black/20 rounded-xl border border-white/5">
      <div className="flex items-center gap-8 relative z-10">
        
        {/* Left: Chaos */}
        <div className="relative w-24 h-24">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute bg-white/10 p-2 rounded text-xs border border-white/5"
              animate={{
                x: [0, 20, 0],
                y: [0, -20, 0],
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 3 + i,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.5,
              }}
              style={{
                top: `${30 * i}%`,
                left: `${10 * i}%`,
              }}
            >
              {i === 0 ? "PDF" : i === 1 ? "CSV" : "Email"}
            </motion.div>
          ))}
        </div>

        {/* Center: Lens */}
        <div className="relative w-4 h-32 bg-accent/20 border border-accent/50 rounded-full blur-[1px] flex items-center justify-center">
            <div className="absolute inset-0 bg-accent/10 blur-xl" />
        </div>

        {/* Right: Order */}
        <div className="flex flex-col gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.5,
                delay: i * 0.2,
                repeat: Infinity,
                repeatDelay: 2,
              }}
              className="w-32 h-8 bg-surface border border-accent/20 rounded flex items-center px-2 gap-2"
            >
               <div className="w-2 h-2 rounded-full bg-accent/50" />
               <div className="w-16 h-2 bg-white/10 rounded" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Funnel Shape Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
          <svg viewBox="0 0 400 200" className="w-full h-full">
              <path d="M50 50 L180 90 L180 110 L50 150" fill="none" stroke="currentColor" strokeWidth="1" className="text-accent" />
          </svg>
      </div>
    </div>
  );
};

export const AgentOrchestrationDiagram = () => {
  return (
    <div className="relative w-full h-full min-h-[300px] flex items-center justify-center overflow-hidden bg-black/20 rounded-xl border border-white/5">
      
      {/* Center Brain */}
      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 w-20 h-20 rounded-full bg-surface border border-accent/50 flex items-center justify-center shadow-[0_0_30px_rgba(0,122,255,0.3)]"
      >
        <Icons.Insights className="w-8 h-8 text-accent" />
      </motion.div>

      {/* Satellites */}
      {[0, 1, 2].map((i) => {
        const angle = (i * 360) / 3;
        const radius = 100;
        // Simple positioning logic
        const x = Math.cos((angle * Math.PI) / 180) * radius;
        const y = Math.sin((angle * Math.PI) / 180) * radius;

        return (
          <motion.div
            key={i}
            className="absolute z-10"
            style={{ x, y }}
            animate={{ y: [y - 5, y + 5, y - 5] }}
            transition={{ duration: 3, delay: i, repeat: Infinity, ease: "easeInOut" }}
          >
             {/* Connection Line */}
             <div className="absolute top-1/2 left-1/2 w-[100px] h-[1px] bg-accent/20 origin-left -z-10" 
                  style={{ 
                      transform: `rotate(${angle + 180}deg) translate(0, -50%)`,
                      width: radius
                  }} 
             />
             
             <div className="w-12 h-12 rounded-xl bg-surface border border-white/10 flex items-center justify-center shadow-lg">
                {i === 0 ? <Icons.DataExtraction className="w-5 h-5 opacity-70" /> : 
                 i === 1 ? <Icons.Workflow className="w-5 h-5 opacity-70" /> : 
                 <Icons.Security className="w-5 h-5 opacity-70" />}
             </div>
          </motion.div>
        );
      })}

      {/* Pulse Rings */}
      <motion.div 
         className="absolute w-40 h-40 border border-accent/10 rounded-full"
         animate={{ scale: [0.8, 1.5], opacity: [0.5, 0] }}
         transition={{ duration: 3, repeat: Infinity }}
      />
    </div>
  );
};
