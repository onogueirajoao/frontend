'use client';

import { motion, Variants } from 'framer-motion';
import Head from 'next/head';
import { useState } from 'react';
import { ClipboardList, ShieldCheck, Star, Trophy, Target, MapPin, Loader2 } from 'lucide-react';

export default function LandingPage() {
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  };

  const [isLoading, setIsLoading] = useState(false);

  const scrollToFeatures = () => {
    document.getElementById('features-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleEnterCampo = () => {
    setIsLoading(true);
    document.body.style.cursor = 'wait';
    setTimeout(() => {
      window.location.href = '/public/intro.php';
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#020302] text-white font-sans selection:bg-[#F7D116] selection:text-black overflow-hidden relative">
      <Head>
        <title>CopaManager Pro | Elite Mundial</title>
        <meta name="description" content="CopaManager Pro - Gerencie sua seleção para a Copa do Mundo 2026" />
      </Head>

      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#08311a_0%,#020302_70%)] opacity-90" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] border border-white/5 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/10 rounded-full" />
        <motion.div animate={{ y: [0, -30, 0], rotate: [0, 5, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} className="absolute top-[15%] left-[10%] opacity-20 hidden lg:block">
          <Trophy size={120} className="text-[#F7D116]" />
        </motion.div>
        <motion.div animate={{ y: [0, 30, 0], rotate: [0, -5, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute bottom-[20%] right-[10%] opacity-20 hidden lg:block">
          <Target size={150} className="text-emerald-500" />
        </motion.div>
        <motion.div animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }} transition={{ duration: 10, repeat: Infinity }} className="absolute top-[40%] right-[15%] hidden lg:block">
          <MapPin size={80} className="text-white" />
        </motion.div>
        <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-emerald-500/10 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-96 bg-gradient-to-t from-[#020302] via-[#020302]/80 to-transparent z-10" />
      </div>

      <header className="relative flex flex-col items-center justify-center min-h-screen px-4 text-center z-20">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="max-w-5xl">
          <div className="flex justify-center mb-4">
            <span className="px-5 py-2 bg-white/5 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-[0.4em] text-[#F7D116] backdrop-blur-xl">
              Football Manager 2026
            </span>
          </div>
          <h1 className="text-7xl md:text-[120px] font-black tracking-tighter mb-4 leading-[0.8] uppercase italic">
            EM BUSCA DA <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F7D116] via-yellow-200 to-[#F7D116] animate-pulse">
              GLÓRIA
            </span>
          </h1>
          <p className="text-lg md:text-2xl text-neutral-400 mb-12 max-w-3xl mx-auto leading-tight font-light uppercase tracking-tight">
            Assuma o comando técnico <br />
            <span className="text-white font-bold">Sabe o Football Manager? Então é quase isso.</span>
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.button 
              onClick={handleEnterCampo}
              disabled={isLoading}
              whileHover={{ scale: 1.1, rotate: -2 }}
              whileTap={{ scale: 0.9 }}
              className="group relative px-12 py-5 bg-[#F7D116] text-black rounded-xl font-black uppercase tracking-tighter text-xl transition-all overflow-hidden shadow-[0_20px_50px_rgba(247,209,22,0.3)] disabled:opacity-70 disabled:cursor-wait disabled:shadow-none"
            >
              {isLoading ? (
                <Loader2 className="w-6 h-6 animate-spin mx-auto" />
              ) : (
                <span className="relative z-10">ENTRE EM CAMPO</span>
              )}
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
            </motion.button>
            <motion.button 
              onClick={scrollToFeatures}
              className="px-10 py-5 border-2 border-white/20 rounded-xl font-black uppercase tracking-tighter text-sm hover:bg-white/5 transition-all"
            >
              PLANO DE JOGO
            </motion.button>
          </div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="absolute bottom-12 left-1/2 -translate-x-1/2">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
              <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-1 h-3 bg-white rounded-full" />
            </div>
          </motion.div>
        </motion.div>
      </header>

      <section id="features-section" className="py-32 px-4 max-w-7xl mx-auto relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <ClipboardList />, title: "TÁTICA ", rank: "TOP CLASS", desc: "Organize, controle e escale os melhores." },
            { icon: <ShieldCheck />, title: "GERENCIAMENTO", rank: "IMPERVIO", desc: "Acompanhe o processo, verifique a stamina e a carga de jogos dos seus atletas" },
            { icon: <Star />, title: "RESULTADOS REAIS", rank: "MVP", desc: "Resultados condizentes com a realidade, monte sua seleção e confirme seu favoritismo" }
          ].map((card, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -20, rotateY: 10 }} className="relative p-1 bg-gradient-to-b from-white/20 to-transparent rounded-[2rem] group cursor-pointer">
              <div className="bg-[#0a0c0a] p-10 rounded-[1.9rem] h-full border border-white/5">
                <div className="flex justify-between items-start mb-8">
                  <div className="text-[#F7D116] group-hover:scale-125 transition-transform duration-500">{card.icon}</div>
                  <span className="text-[10px] font-bold px-3 py-1 bg-white/5 rounded-full text-neutral-500 group-hover:text-[#F7D116] transition-colors">{card.rank}</span>
                </div>
                <h3 className="text-3xl font-black mb-4 italic uppercase">{card.title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed group-hover:text-neutral-300 transition-colors">{card.desc}</p>
                <div className="mt-8 pt-6 border-t border-white/5 flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#F7D116] rounded-full animate-ping" />
                  <span className="text-[10px] font-bold text-neutral-600 uppercase">Acompanhe</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="py-20 relative z-20 text-center">
        <div className="max-w-4xl mx-auto px-4 border-t border-white/5 pt-10">
          <div className="flex flex-wrap justify-center gap-8 opacity-30 font-black italic text-2xl">
            <span>MUNDIAL 2026</span><span>FIFA</span><span>WORLD CUP</span><span>COMMENBOL</span>
          </div>
          <p className="mt-10 text-neutral-600 text-[10px] uppercase tracking-[0.5em]">Aproveite o game!</p>
        </div>
      </footer>
    </div>
  );
}