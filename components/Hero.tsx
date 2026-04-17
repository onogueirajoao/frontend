import { motion } from "framer-motion";

export const Hero = () => {
  return (
    <section className="relative flex flex-col items-center justify-center py-24 px-6 text-center overflow-hidden">
      {/* Background Grid Estilo Vercel */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="inline-block px-3 py-1 mb-6 text-sm font-medium tracking-tight text-secondary bg-secondary/10 rounded-full border border-secondary/20">
          World Cup Edition 2026 🏆
        </span>
        <h1 className="text-6xl md:text-8xl font-display font-extrabold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
          ONDE A PERFORMANCE <br /> ENCONTRA A <span className="text-primary">GLÓRIA.</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10">
          Suba de divisão no mercado digital com a infraestrutura que não falha sob pressão. Design de elite para resultados de campeão.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-lg hover:scale-105 transition-transform shadow-lg shadow-primary/20">
            Começar minha Jornada →
          </button>
          <button className="px-8 py-4 bg-background border border-border font-bold rounded-lg hover:bg-muted transition-colors">
            Ver Demonstração
          </button>
        </div>
      </motion.div>
    </section>
  );
};