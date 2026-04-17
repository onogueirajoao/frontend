const features = [
  { title: "Velocidade de Contra-ataque", desc: "Carregamento em milissegundos para não perder nenhuma conversão." },
  { title: "Defesa Impenetrável", desc: "Segurança de nível enterprise para seus dados e de seus clientes." },
  { title: "Tática Personalizada", desc: "Layouts adaptáveis que se ajustam a qualquer dispositivo como um esquema tático." }
];

export const Features = () => {
  return (
    <section className="py-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-6">
      {features.map((f, i) => (
        <div key={i} className="p-8 rounded-2xl border border-border bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-colors group">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
            <div className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
          </div>
          <h3 className="text-xl font-bold mb-3">{f.title}</h3>
          <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
        </div>
      ))}
    </section>
  );
};