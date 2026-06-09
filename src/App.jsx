import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Heart, 
  Camera, 
  Calendar, 
  MapPin, 
  Phone, 
  Award, 
  ShieldCheck, 
  Clock, 
  Sparkles, 
  Check, 
  ChevronRight, 
  Menu, 
  X,
  MessageCircle,
  Activity
} from 'lucide-react';

// Registra o ScrollTrigger para animações de rolagem
gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Refs para animações
  const heroRef = useRef(null);
  const philosophyRef = useRef(null);
  const protocolRef = useRef(null);
  const featuresRef = useRef(null);

  // Monitora o scroll para alterar o estilo da Navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // GSAP Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Hero Animations (Fade-in com Stagger)
      gsap.fromTo('.hero-fade-up', 
        { y: 50, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1.2, 
          stagger: 0.15, 
          ease: 'power3.out' 
        }
      );

      // 2. Features Animation on Enter
      gsap.fromTo('.feature-card',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: featuresRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );

      // 3. Philosophy Parallax & Text split reveal
      gsap.fromTo('.phil-text',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: philosophyRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none'
          }
        }
      );

      // 4. Protocol Sticky Stacking Setup
      const cards = gsap.utils.toArray('.protocol-card');
      if (cards.length > 0 && window.innerWidth > 1024) {
        cards.forEach((card, index) => {
          if (index < cards.length - 1) {
            gsap.to(card, {
              scale: 0.9,
              opacity: 0.4,
              filter: 'blur(10px)',
              scrollTrigger: {
                trigger: card,
                start: 'top top+=100',
                endTrigger: cards[index + 1],
                end: 'top top+=100',
                scrub: true,
              }
            });
          }
        });
      }

    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen bg-background text-dark selection:bg-accent selection:text-background font-sans overflow-x-hidden">
      
      {/* NAVBAR: A Ilha Flutuante */}
      <nav className={`fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-6xl z-50 rounded-full transition-premium py-3 px-6 md:px-8 flex items-center justify-between ${
        scrolled 
          ? 'bg-primary/95 backdrop-blur-xl border border-primary-light/30 shadow-2xl text-background' 
          : 'bg-transparent text-background'
      }`}>
        <div className="flex items-center space-x-2">
          <span className="font-heading text-lg font-bold tracking-tight">PELUDOS<span className="text-accent">.</span>PET</span>
        </div>

        {/* Links Desktop */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide">
          <a href="#inicio" className="hover:text-accent transition-colors duration-300">Início</a>
          <a href="#diferenciais" className="hover:text-accent transition-colors duration-300">Diferenciais</a>
          <a href="#manifesto" className="hover:text-accent transition-colors duration-300">Manifesto</a>
          <a href="#protocolo" className="hover:text-accent transition-colors duration-300">Como Funciona</a>
          <a href="#planos" className="hover:text-accent transition-colors duration-300">Planos</a>
        </div>

        {/* Botão CTA Desktop */}
        <div className="hidden md:block">
          <a 
            href="https://wa.me/5531985657311?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20o%20hotel%20e%20creche%20para%20meu%20pet!"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-magnetic btn-slide-bg bg-accent hover:bg-accent-light text-background font-bold text-xs uppercase tracking-wider py-3 px-6 rounded-full inline-flex items-center space-x-2"
          >
            <span>Reservar Vaga</span>
            <ChevronRight size={14} />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-1 hover:text-accent transition-colors"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu Panel */}
        {mobileMenuOpen && (
          <div className="absolute top-16 left-0 right-0 bg-primary border border-primary-light/30 shadow-2xl rounded-[2rem] p-6 flex flex-col space-y-4 md:hidden text-background transition-all">
            <a 
              href="#inicio" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-center hover:text-accent border-b border-primary-light/20"
            >
              Início
            </a>
            <a 
              href="#diferenciais" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-center hover:text-accent border-b border-primary-light/20"
            >
              Diferenciais
            </a>
            <a 
              href="#manifesto" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-center hover:text-accent border-b border-primary-light/20"
            >
              Manifesto
            </a>
            <a 
              href="#protocolo" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-center hover:text-accent border-b border-primary-light/20"
            >
              Como Funciona
            </a>
            <a 
              href="#planos" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-center hover:text-accent border-b border-primary-light/20"
            >
              Planos
            </a>
            <a 
              href="https://wa.me/5531985657311?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20o%20hotel%20e%20creche%20para%20meu%20pet!"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent text-background py-3 rounded-full font-bold text-center block"
            >
              Falar no WhatsApp
            </a>
          </div>
        )}
      </nav>

      {/* SECTION B: HERO - A Cena de Abertura */}
      <section 
        id="inicio"
        ref={heroRef}
        className="relative h-[100dvh] flex items-end justify-start overflow-hidden bg-[#1D2B23]"
      >
        {/* Imagem de Fundo Premium */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=85&w=1920" 
            alt="Cachorro Golden Retriever feliz e acolhido" 
            className="w-full h-full object-cover object-center opacity-85 scale-105"
          />
          {/* Degradê primário para preto no fundo */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-transparent to-transparent hidden md:block" />
        </div>

        {/* Conteúdo empurrado para o terço inferior esquerdo */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-12 pb-16 md:pb-24 flex flex-col items-start text-background">
          <div className="inline-flex items-center space-x-2 bg-background/15 backdrop-blur-md rounded-full px-4 py-1.5 mb-6 border border-background/10 hero-fade-up">
            <span className="status-pulse"></span>
            <span className="text-xs font-mono uppercase tracking-widest text-[#E8E6DF]">Hotel Domiciliar & Creche · Belo Horizonte</span>
          </div>

          <h1 className="text-4xl md:text-7xl font-heading font-black tracking-tight leading-[1.05] max-w-4xl hero-fade-up mb-6">
            O carinho e acolhimento da sua casa, na nossa{' '}
            <span className="font-drama italic font-normal text-accent block mt-2 text-5xl md:text-8xl">
              Segunda Família.
            </span>
          </h1>

          <p className="text-base md:text-lg text-[#E6E3D8] font-light max-w-xl mb-8 leading-relaxed hero-fade-up">
            Hospedagem domiciliar livre, sem gaiolas e 100% familiar no bairro Paquetá. Seu peludo cercado de carinho, cuidados atentos e diversão com quem entende e ama cães.
          </p>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 hero-fade-up">
            <a 
              href="https://wa.me/5531985657311?text=Ol%C3%A1%2C%20quero%20conhecer%20as%20vagas%20de%20hospedagem%20do%20Peludos%20Pet!"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-magnetic btn-slide-bg bg-accent hover:bg-accent-light text-background font-bold px-8 py-4 rounded-full flex items-center justify-center space-x-2 text-sm uppercase tracking-wider shadow-lg shadow-accent/20"
            >
              <span>Reservar Estadia</span>
              <MessageCircle size={18} />
            </a>
            <a 
              href="#diferenciais"
              className="btn-magnetic border border-background/30 hover:border-background/80 hover:bg-background/10 text-background px-8 py-4 rounded-full flex items-center justify-center space-x-2 text-sm font-medium transition-colors"
            >
              <span>Conhecer os Diferenciais</span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION C: FEATURES - Artefatos Funcionais Interativos */}
      <section 
        id="diferenciais"
        ref={featuresRef}
        className="py-24 md:py-32 bg-background relative overflow-hidden"
      >
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          
          {/* Header da Seção */}
          <div className="max-w-3xl mb-20">
            <span className="text-accent text-xs font-mono uppercase tracking-widest block mb-3">Diferenciais do Nosso Cuidado</span>
            <h2 className="text-3xl md:text-5xl font-heading font-black tracking-tight leading-tight">
              Mais do que hospedar: integramos seu pet à nossa rotina de carinho.
            </h2>
          </div>

          {/* Grid de 3 Cards Interativos (Micro-UIs) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Card 1: Diagnostic Shuffler (Atividades & Dicas) */}
            <FeatureCardShuffler />

            {/* Card 2: Telemetry Typewriter (Relatórios em Tempo Real) */}
            <FeatureCardTypewriter />

            {/* Card 3: Cursor Protocol Scheduler (Rotina Individual) */}
            <FeatureCardScheduler />

          </div>
        </div>
      </section>

      {/* SECTION D: PHILOSOPHY - O Manifesto */}
      <section 
        id="manifesto"
        ref={philosophyRef}
        className="relative py-28 md:py-40 bg-[#1A2620] text-background overflow-hidden"
      >
        {/* Parallax Organic Background Texture */}
        <div className="absolute inset-0 opacity-15 pointer-events-none mix-blend-overlay">
          <img 
            src="https://images.unsplash.com/photo-1518173946687-a4c8a383392e?auto=format&fit=crop&q=80&w=1500" 
            alt="Textura de folhas orgânicas" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center flex flex-col items-center">
          <Heart size={44} className="text-accent mb-8 animate-pulse" />
          
          <span className="text-accent/80 text-xs font-mono uppercase tracking-widest mb-6">Nossa Filosofia de Vida</span>

          <div className="space-y-8 max-w-4xl">
            <p className="phil-text text-lg md:text-2xl text-[#C2BEB5] font-light leading-relaxed">
              A maioria dos hotéis tradicionais foca em:
              <span className="block text-background font-medium mt-1">
                Gaiolas, canis frios, grades e isolamento para manter os cães organizados.
              </span>
            </p>

            <div className="phil-text py-2 w-12 h-px bg-accent/40 mx-auto" />

            <h3 className="phil-text text-3xl md:text-6xl font-heading font-black tracking-tight leading-tight">
              Nós focamos em: dar liberdade total, afeto constante e o{' '}
              <span className="font-drama italic font-normal text-accent">
                calor de um lar verdadeiro.
              </span>
            </h3>

            <p className="phil-text text-[#E6E3D8] text-sm md:text-base font-light max-w-2xl mx-auto leading-relaxed">
              Acreditamos que o distanciamento da família já é um desafio. Por isso, a Ana e sua família acolhem cada pet no sofá, na cama e na rotina da casa, exatamente como eles fazem em seus próprios lares.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION E: PROTOCOL - Sticky Stacking com ScrollTrigger */}
      <section 
        id="protocolo"
        ref={protocolRef}
        className="bg-background"
      >
        {/* Título Estático de Entrada da Jornada */}
        <div className="max-w-6xl mx-auto px-6 md:px-12 pt-24 pb-8">
          <span className="text-accent text-xs font-mono uppercase tracking-widest block mb-3">Protocolo de Segurança e Acolhimento</span>
          <h2 className="text-3xl md:text-5xl font-heading font-black tracking-tight">
            Como funciona a estadia dos sonhos
          </h2>
        </div>

        {/* Container dos Cards de Empilhamento */}
        <div className="relative max-w-6xl mx-auto px-6 md:px-12 pb-24 md:pb-32 space-y-12 lg:space-y-0">
          
          {/* Card 1: Adaptação */}
          <div className="protocol-card lg:sticky lg:top-28 bg-[#2A3830] text-background rounded-[2.5rem] p-8 md:p-16 shadow-2xl flex flex-col lg:flex-row items-center justify-between min-h-[500px] border border-primary-light/10 mb-12">
            <div className="w-full lg:w-1/2 flex flex-col justify-center mb-8 lg:mb-0">
              <span className="text-accent font-mono text-xs uppercase tracking-widest mb-4">01. Conexão Segura</span>
              <h3 className="text-2xl md:text-4xl font-heading font-black mb-6">Avaliação & Adaptação</h3>
              <p className="text-[#C2BEB5] font-light leading-relaxed max-w-md mb-6">
                Antes da primeira hospedagem, agendamos um dia de adaptação. A Ana acompanha o comportamento do seu peludo, garantindo que ele se sinta confortável em nosso espaço e com a matilha.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center text-sm text-[#E6E3D8] font-light">
                  <Check size={16} className="text-accent mr-3" />
                  Triagem sanitária obrigatória (vacinas e antipulgas em dia)
                </li>
                <li className="flex items-center text-sm text-[#E6E3D8] font-light">
                  <Check size={16} className="text-accent mr-3" />
                  Acompanhamento de sociabilidade individualizado
                </li>
              </ul>
            </div>
            <div className="w-full lg:w-5/12 flex items-center justify-center">
              <div className="relative w-64 h-64 flex items-center justify-center">
                {/* Círculos concêntricos animados */}
                <svg className="absolute w-full h-full animate-[spin_40s_linear_infinite]" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#CC5833" strokeWidth="0.5" strokeDasharray="5 5" />
                  <circle cx="50" cy="50" r="35" fill="none" stroke="#3D5246" strokeWidth="1" />
                  <circle cx="50" cy="50" r="25" fill="none" stroke="#CC5833" strokeWidth="0.5" strokeDasharray="3 3" />
                </svg>
                <div className="z-10 bg-primary-light/40 backdrop-blur-md w-28 h-28 rounded-full border border-background/20 flex items-center justify-center">
                  <Award size={40} className="text-accent" />
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Estadia */}
          <div className="protocol-card lg:sticky lg:top-28 bg-primary text-background rounded-[2.5rem] p-8 md:p-16 shadow-2xl flex flex-col lg:flex-row items-center justify-between min-h-[500px] border border-primary-light/10 mb-12">
            <div className="w-full lg:w-1/2 flex flex-col justify-center mb-8 lg:mb-0">
              <span className="text-accent font-mono text-xs uppercase tracking-widest mb-4">02. Vivência Diária</span>
              <h3 className="text-2xl md:text-4xl font-heading font-black mb-6">Dia a Dia & Acompanhamento</h3>
              <p className="text-[#C2BEB5] font-light leading-relaxed max-w-md mb-6">
                Uma rotina balanceada com brincadeiras no quintal, momentos de descanso, carinho no sofá e alimentação controlada. E o melhor: você recebe fotos e vídeos o tempo todo pelo WhatsApp para matar a saudade.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center text-sm text-[#E6E3D8] font-light">
                  <Check size={16} className="text-accent mr-3" />
                  Atualizações fotográficas regulares e transparentes
                </li>
                <li className="flex items-center text-sm text-[#E6E3D8] font-light">
                  <Check size={16} className="text-accent mr-3" />
                  Respeito estrito aos horários de alimentação e medicação
                </li>
              </ul>
            </div>
            <div className="w-full lg:w-5/12 flex items-center justify-center">
              <div className="relative w-64 h-64 bg-background/5 border border-background/10 rounded-2xl overflow-hidden flex flex-col items-center justify-center">
                {/* Linha laser de scanner */}
                <div className="absolute top-0 left-0 w-full h-1 bg-accent/80 shadow-[0_0_15px_#CC5833] animate-[bounce_4s_infinite_ease-in-out]" />
                <div className="grid grid-cols-5 gap-3 p-4 opacity-30">
                  {Array.from({ length: 25 }).map((_, i) => (
                    <div key={i} className="w-3 h-3 rounded-full bg-accent" />
                  ))}
                </div>
                <Camera size={36} className="absolute text-background animate-pulse" />
              </div>
            </div>
          </div>

          {/* Card 3: Check-out */}
          <div className="protocol-card lg:sticky lg:top-28 bg-[#1A2620] text-background rounded-[2.5rem] p-8 md:p-16 shadow-2xl flex flex-col lg:flex-row items-center justify-between min-h-[500px] border border-primary-light/10">
            <div className="w-full lg:w-1/2 flex flex-col justify-center mb-8 lg:mb-0">
              <span className="text-accent font-mono text-xs uppercase tracking-widest mb-4">03. O Retorno</span>
              <h3 className="text-2xl md:text-4xl font-heading font-black mb-6">Check-out & Relatório</h3>
              <p className="text-[#C2BEB5] font-light leading-relaxed max-w-md mb-6">
                Ao final do período, você busca seu pet ou ele é entregue de volta para você. Nós enviamos um relatório detalhado de como foi a experiência, o comportamento dele e as dicas especiais observadas pela Ana.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center text-sm text-[#E6E3D8] font-light">
                  <Check size={16} className="text-accent mr-3" />
                  Cão relaxado, lavado e pronto para matar a saudade
                </li>
                <li className="flex items-center text-sm text-[#E6E3D8] font-light">
                  <Check size={16} className="text-accent mr-3" />
                  Dicas comportamentais e feedback de sociabilidade
                </li>
              </ul>
            </div>
            <div className="w-full lg:w-5/12 flex items-center justify-center">
              <div className="relative w-full max-w-[280px]">
                {/* Wave EKG */}
                <svg className="w-full h-32" viewBox="0 0 100 30" fill="none">
                  <path 
                    d="M0 15 H40 L43 5 L46 25 L49 12 L52 17 L55 15 H100" 
                    stroke="#CC5833" 
                    strokeWidth="1.5" 
                    className="ekg-line"
                  />
                  <path 
                    d="M0 15 H40 L43 5 L46 25 L49 12 L52 17 L55 15 H100" 
                    stroke="#3D5246" 
                    strokeWidth="1" 
                    strokeOpacity="0.4"
                  />
                </svg>
                <div className="text-center font-mono text-xs uppercase tracking-widest text-[#C2BEB5] mt-4 flex items-center justify-center space-x-2">
                  <Activity size={12} className="text-accent" />
                  <span>Pet Saudável & Feliz</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION F: MEMBERSHIP / PRICING - Preços e Planos */}
      <section 
        id="planos"
        className="py-24 md:py-32 bg-background relative"
      >
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-accent text-xs font-mono uppercase tracking-widest block mb-3">Vagas Limitadas</span>
            <h2 className="text-3xl md:text-5xl font-heading font-black tracking-tight leading-none mb-6">
              Escolha o cuidado ideal
            </h2>
            <p className="text-dark/70 font-light leading-relaxed">
              Trabalhamos com número restrito de cães para garantir atenção individualizada e segurança total. Escolha o serviço perfeito para o seu pet.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            
            {/* Plano 1: Creche */}
            <div className="bg-[#EAE7DC] border border-cream-dark/60 rounded-[2rem] p-8 flex flex-col justify-between hover:translate-y-[-4px] transition-premium shadow-sm">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-dark/60">Socialização Diária</span>
                <h3 className="text-2xl font-heading font-black mt-2 mb-4">Creche Domiciliar</h3>
                <p className="text-dark/70 text-sm font-light mb-6">
                  Seu pet passa o dia conosco, gastando energia e interagindo, enquanto você trabalha livre de preocupações.
                </p>
                <div className="flex items-baseline space-x-1 mb-8">
                  <span className="text-sm font-light text-dark/70">A partir de</span>
                  <span className="text-3xl font-heading font-black">R$ 55</span>
                  <span className="text-xs font-mono text-dark/60">/dia</span>
                </div>
                <div className="w-full h-px bg-dark/10 mb-8" />
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center text-sm text-dark/80 font-light">
                    <Check size={16} className="text-accent mr-3 shrink-0" />
                    Período de até 10 horas
                  </li>
                  <li className="flex items-center text-sm text-dark/80 font-light">
                    <Check size={16} className="text-accent mr-3 shrink-0" />
                    Brincadeiras supervisionadas no jardim
                  </li>
                  <li className="flex items-center text-sm text-dark/80 font-light">
                    <Check size={16} className="text-accent mr-3 shrink-0" />
                    Fotos e vídeos da rotina
                  </li>
                </ul>
              </div>
              <a 
                href="https://wa.me/5531985657311?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20valores%20e%20disponibilidade%20para%20a%20Creche!"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full btn-magnetic text-center py-4 rounded-full border border-dark/30 hover:border-dark hover:bg-dark hover:text-background transition-colors text-xs font-bold uppercase tracking-wider block"
              >
                Consultar Vagas
              </a>
            </div>

            {/* Plano 2: Hotel (Destaque) */}
            <div className="bg-primary text-background rounded-[2rem] p-8 flex flex-col justify-between hover:translate-y-[-4px] transition-premium shadow-2xl relative border border-primary-light/30 transform md:scale-105">
              <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-accent text-background font-mono text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full font-bold shadow-lg">
                Mais Procurado
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-accent">Hospedagem Afetiva</span>
                <h3 className="text-2xl font-heading font-black mt-2 mb-4">Hotel Domiciliar</h3>
                <p className="text-[#C2BEB5] text-sm font-light mb-6">
                  Seu pet vive e dorme em nossa casa. Liberdade total, sem gaiolas, dormindo no quarto e com carinho 24 horas.
                </p>
                <div className="flex items-baseline space-x-1 mb-8">
                  <span className="text-sm font-light text-[#C2BEB5]">A partir de</span>
                  <span className="text-3xl font-heading font-black text-background">R$ 80</span>
                  <span className="text-xs font-mono text-[#C2BEB5]">/diária</span>
                </div>
                <div className="w-full h-px bg-background/10 mb-8" />
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center text-sm text-[#E6E3D8] font-light">
                    <Check size={16} className="text-accent mr-3 shrink-0" />
                    Pernoite e vivência 100% livre em casa
                  </li>
                  <li className="flex items-center text-sm text-[#E6E3D8] font-light">
                    <Check size={16} className="text-accent mr-3 shrink-0" />
                    Ana envia atualizações frequentes no WhatsApp
                  </li>
                  <li className="flex items-center text-sm text-[#E6E3D8] font-light">
                    <Check size={16} className="text-accent mr-3 shrink-0" />
                    Atenção e carinho familiar garantidos
                  </li>
                  <li className="flex items-center text-sm text-[#E6E3D8] font-light">
                    <Check size={16} className="text-accent mr-3 shrink-0" />
                    Cuidado por quem entende de cães
                  </li>
                </ul>
              </div>
              <a 
                href="https://wa.me/5531985657311?text=Ol%C3%A1%2C%20gostaria%20de%20reservar%20uma%20hospedagem%20para%20meu%20pet!"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full btn-magnetic btn-slide-bg bg-accent hover:bg-accent-light text-background font-bold text-xs uppercase tracking-wider py-4 rounded-full text-center block shadow-lg shadow-accent/20"
              >
                Reservar Vaga no WhatsApp
              </a>
            </div>

            {/* Plano 3: Pacote Mensal */}
            <div className="bg-[#EAE7DC] border border-cream-dark/60 rounded-[2rem] p-8 flex flex-col justify-between hover:translate-y-[-4px] transition-premium shadow-sm">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-dark/60">Rotina & Frequência</span>
                <h3 className="text-2xl font-heading font-black mt-2 mb-4">Mensalidade Creche</h3>
                <p className="text-dark/70 text-sm font-light mb-6">
                  Para pets que frequentam toda semana. Economia, rotina estruturada e sociabilidade contínua.
                </p>
                <div className="flex items-baseline space-x-1 mb-8">
                  <span className="text-sm font-light text-dark/70">A partir de</span>
                  <span className="text-3xl font-heading font-black">R$ 390</span>
                  <span className="text-xs font-mono text-dark/60">/mês</span>
                </div>
                <div className="w-full h-px bg-dark/10 mb-8" />
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center text-sm text-dark/80 font-light">
                    <Check size={16} className="text-accent mr-3 shrink-0" />
                    Opções de 2 a 5 dias por semana
                  </li>
                  <li className="flex items-center text-sm text-dark/80 font-light">
                    <Check size={16} className="text-accent mr-3 shrink-0" />
                    Prioridade em reservas de feriados
                  </li>
                  <li className="flex items-center text-sm text-dark/80 font-light">
                    <Check size={16} className="text-accent mr-3 shrink-0" />
                    Acompanhamento de evolução comportamental
                  </li>
                </ul>
              </div>
              <a 
                href="https://wa.me/5531985657311?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20os%20pacotes%20mensais%20de%20creche!"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full btn-magnetic text-center py-4 rounded-full border border-dark/30 hover:border-dark hover:bg-dark hover:text-background transition-colors text-xs font-bold uppercase tracking-wider block"
              >
                Falar com a Ana
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* SEÇÃO DE AVALIAÇÕES REAIS (DEPOIMENTOS DO GOOGLE) */}
      <section className="py-24 bg-[#E6E3D8]/30 border-t border-cream-dark/40 relative">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          
          <div className="flex flex-col md:flex-row items-baseline justify-between mb-16">
            <div>
              <span className="text-accent text-xs font-mono uppercase tracking-widest block mb-3">Opinião dos Tutores</span>
              <h2 className="text-3xl md:text-5xl font-heading font-black tracking-tight">
                Amado pelos cães, aprovado pelos donos
              </h2>
            </div>
            <div className="flex items-center space-x-2 mt-4 md:mt-0 bg-background px-4 py-2 rounded-full border border-cream-dark shadow-sm">
              <span className="text-xl font-bold font-heading text-dark">5.0</span>
              <div className="flex text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="text-lg">★</span>
                ))}
              </div>
              <span className="text-xs text-dark/60 font-mono">(91 avaliações no Google)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Depoimento 1 */}
            <div className="bg-background border border-cream-dark/50 rounded-[2rem] p-8 shadow-sm flex flex-col justify-between hover:translate-y-[-2px] transition-premium">
              <p className="text-dark/80 font-light italic text-sm leading-relaxed mb-8">
                "Meu cachorrinho amou e eu também!!! A Ana, dona de lá, é um amor! Entende muiiiito sobre cachorros, me deu várias dicas! Super recomendo, cuidadosa demais."
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-background font-bold text-xs">
                  DL
                </div>
                <div>
                  <h4 className="text-sm font-bold text-dark font-heading">Debora Lott</h4>
                  <span className="text-xs text-dark/40 font-mono">Tutora e cliente no Google</span>
                </div>
              </div>
            </div>

            {/* Depoimento 2 */}
            <div className="bg-background border border-cream-dark/50 rounded-[2rem] p-8 shadow-sm flex flex-col justify-between hover:translate-y-[-2px] transition-premium">
              <p className="text-dark/80 font-light italic text-sm leading-relaxed mb-8">
                "Minha experiencia no @peludoshotel foi otima, a Ana super atenciosa, mandava foto o tempo todo. Minha pequena kate ficou tão a vontade que subia ate na cadeira nos horarios da refeição igual faz em casa..."
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-background font-bold text-xs">
                  VP
                </div>
                <div>
                  <h4 className="text-sm font-bold text-dark font-heading">Vivi Pedrosa</h4>
                  <span className="text-xs text-dark/40 font-mono">Local Guide · Cliente</span>
                </div>
              </div>
            </div>

            {/* Depoimento 3 */}
            <div className="bg-background border border-cream-dark/50 rounded-[2rem] p-8 shadow-sm flex flex-col justify-between hover:translate-y-[-2px] transition-premium">
              <p className="text-dark/80 font-light italic text-sm leading-relaxed mb-8">
                "Segunda casa da minha costelinha, hotel que cuida do nosso pet com amor e carinho, responsabilidade e muito respeito! Ótimos profissionais ! Super recomendo."
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-slate flex items-center justify-center text-background font-bold text-xs">
                  IL
                </div>
                <div>
                  <h4 className="text-sm font-bold text-dark font-heading">Iolanda Lopes</h4>
                  <span className="text-xs text-dark/40 font-mono">Tutora de Costelinha</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION G: FOOTER */}
      <footer className="bg-dark text-background rounded-t-[4rem] pt-20 pb-12 mt-12 relative overflow-hidden">
        {/* SVG background details */}
        <div className="absolute inset-0 pointer-events-none opacity-5 z-0">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#FAF8F5" strokeWidth="1"/>
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="md:col-span-2">
            <span className="font-heading text-xl font-bold tracking-tight block mb-4">
              PELUDOS<span className="text-accent">.</span>PET
            </span>
            <p className="text-[#C2BEB5] font-light max-w-md text-sm leading-relaxed mb-6">
              Creche e Hotel Domiciliar para cães em Belo Horizonte. Hospedagem livre, segura e afetiva integrada à rotina familiar de quem ama cães.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/5 hover:bg-accent border border-background/10 hover:border-accent text-background flex items-center justify-center transition-premium"
                aria-label="Instagram"
              >
                <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a 
                href="https://wa.me/5531985657311" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/5 hover:bg-accent border border-background/10 hover:border-accent text-background flex items-center justify-center transition-premium"
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold text-sm tracking-wider uppercase text-accent mb-4">Navegação</h4>
            <ul className="space-y-2 text-sm text-[#C2BEB5] font-light">
              <li><a href="#inicio" className="hover:text-background transition-colors">Início</a></li>
              <li><a href="#diferenciais" className="hover:text-background transition-colors">Diferenciais</a></li>
              <li><a href="#manifesto" className="hover:text-background transition-colors">Manifesto</a></li>
              <li><a href="#protocolo" className="hover:text-background transition-colors">Como Funciona</a></li>
              <li><a href="#planos" className="hover:text-background transition-colors">Planos</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-sm tracking-wider uppercase text-accent mb-4">Contato & Local</h4>
            <ul className="space-y-4 text-sm text-[#C2BEB5] font-light">
              <li className="flex items-start">
                <MapPin size={16} className="text-accent mr-3 mt-1 shrink-0" />
                <span>R. Suzana Maria - Paquetá<br/>Belo Horizonte - MG<br/>CEP 31340-250</span>
              </li>
              <li className="flex items-center">
                <Phone size={16} className="text-accent mr-3 shrink-0" />
                <a href="tel:+5531985657311" className="hover:text-background transition-colors">(31) 98565-7311</a>
              </li>
              <li className="flex items-center text-xs font-mono text-[#8E8A80]">
                <span>Aberto Diariamente até 19:00</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between text-xs text-[#8E8A80] font-mono">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <span className="status-pulse"></span>
            <span>Sistema Operacional: Peludos Pet ONLINE</span>
          </div>
          <p>© {new Date().getFullYear()} Peludos Pet. Todos os direitos reservados. Feito com amor por Ana & família.</p>
        </div>

      </footer>

    </div>
  );
}

/* ==========================================================================
   COMPONENTES INTERNOS (MICRO-UIs DE FUNCIONALIDADES)
   ========================================================================== */

/**
 * FEATURE CARD 1: Diagnostic Shuffler (Rotacionador de cuidados)
 */
function FeatureCardShuffler() {
  const [items, setItems] = useState([
    {
      id: 1,
      title: "Alimentação 100% Caseira",
      desc: "Mantemos estritamente a rotina alimentar de ração, AN (Alimentação Natural) e medicações conforme orientação.",
      color: "bg-[#2E4036] text-background",
      badge: "Alimentação"
    },
    {
      id: 2,
      title: "Socialização Controlada",
      desc: "Interação e brincadeiras diárias somente com cães avaliados de temperamento compatível.",
      color: "bg-[#CC5833] text-background",
      badge: "Sociabilidade"
    },
    {
      id: 3,
      title: "Ambiente Antiestresse",
      desc: "Sem ruídos industriais ou gaiolas. Estimulação mental, carinho e descanso na medida certa.",
      color: "bg-[#2C3A31] text-background",
      badge: "Bem-estar"
    }
  ]);

  const cardContainerRef = useRef(null);

  const handleShuffle = () => {
    // Animação GSAP com física elástica
    gsap.fromTo('.shuffle-item', 
      { scale: 0.9, opacity: 0.5, y: -20 },
      { scale: 1, opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.5)' }
    );
    
    // Altera a fila dos itens
    setItems((prev) => {
      const copy = [...prev];
      const last = copy.pop();
      if (last) copy.unshift(last);
      return copy;
    });
  };

  useEffect(() => {
    // Troca automática a cada 4 segundos
    const timer = setInterval(() => {
      handleShuffle();
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-[#EAE7DC] border border-cream-dark/60 rounded-[2.5rem] p-8 flex flex-col justify-between min-h-[420px] shadow-sm feature-card">
      <div>
        <span className="bg-[#2E4036]/10 text-primary text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full font-bold">
          Micro-UI: Care Shuffler
        </span>
        <h3 className="text-xl font-heading font-black mt-4 mb-2">Cuidados Diários Especiais</h3>
        <p className="text-dark/70 text-xs font-light leading-relaxed mb-6">
          Garantimos o bem-estar físico e emocional do seu melhor amigo com metodologias afetivas integradas.
        </p>

        {/* Stack de Cards Shuffler */}
        <div ref={cardContainerRef} className="relative h-44 mb-6">
          {items.map((item, index) => {
            // Estilos de profundidade baseados no index
            const isTop = index === 0;
            const isMiddle = index === 1;
            
            return (
              <div
                key={item.id}
                className={`shuffle-item absolute inset-x-0 bottom-0 rounded-2xl p-4 transition-all duration-500 shadow-lg border border-background/10 ${item.color} ${
                  isTop 
                    ? 'z-20 scale-100 translate-y-0 opacity-100' 
                    : isMiddle 
                      ? 'z-10 scale-95 translate-y-[-14px] opacity-70' 
                      : 'z-0 scale-90 translate-y-[-28px] opacity-35'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider bg-background/25 px-2 py-0.5 rounded">
                    {item.badge}
                  </span>
                  {isTop && <Sparkles size={14} className="text-accent animate-pulse" />}
                </div>
                <h4 className="text-sm font-bold font-heading mb-1">{item.title}</h4>
                <p className="text-[11px] leading-relaxed opacity-90 font-light">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      <button 
        onClick={handleShuffle}
        className="btn-magnetic w-full py-3 rounded-full bg-dark hover:bg-primary text-background font-mono text-xs uppercase tracking-wider flex items-center justify-center space-x-2"
      >
        <span>Alternar Cuidados</span>
        <Sparkles size={12} className="text-accent" />
      </button>
    </div>
  );
}

/**
 * FEATURE CARD 2: Telemetry Typewriter (Feed em tempo real)
 */
function FeatureCardTypewriter() {
  const updates = [
    "10:15 - Costelinha acabou de comer sua fruta favorita 🍌",
    "11:30 - Hora do sol: banho de grama coletivo no quintal ☀️",
    "13:30 - Kate subiu na cadeira para almoçar com a Ana 🐶",
    "15:00 - Soneca da tarde no quarto com ventilador ligado 💤",
    "16:40 - Envio de fotos e vídeos para os tutores no WhatsApp 📸",
    "18:00 - Rotina comportamental: farejamento e relaxamento 🧘‍♂️"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [typing, setTyping] = useState(true);

  // Efeito de Typewriter
  useEffect(() => {
    let charIndex = 0;
    const fullText = updates[currentIndex];
    setTyping(true);
    setDisplayText('');

    const interval = setInterval(() => {
      if (charIndex < fullText.length) {
        setDisplayText((prev) => prev + fullText.charAt(charIndex));
        charIndex++;
      } else {
        clearInterval(interval);
        setTyping(false);
        // Espera 3 segundos e passa para o próximo feed
        setTimeout(() => {
          setCurrentIndex((prev) => (prev + 1) % updates.length);
        }, 3000);
      }
    }, 45); // velocidade de digitação

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <div className="bg-[#EAE7DC] border border-cream-dark/60 rounded-[2.5rem] p-8 flex flex-col justify-between min-h-[420px] shadow-sm feature-card">
      <div>
        <span className="bg-[#2E4036]/10 text-primary text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full font-bold">
          Micro-UI: Telemetry Feed
        </span>
        <h3 className="text-xl font-heading font-black mt-4 mb-2">Relatórios em Tempo Real</h3>
        <p className="text-dark/70 text-xs font-light leading-relaxed mb-6">
          Acompanhe o dia do seu cachorro em Belo Horizonte. Mandamos notícias fresquinhas pelo WhatsApp.
        </p>

        {/* Console / Terminal Feed */}
        <div className="bg-dark text-background rounded-2xl p-5 font-mono text-xs min-h-[160px] border border-primary-light/20 flex flex-col justify-between shadow-inner">
          <div className="flex items-center justify-between mb-4 border-b border-background/10 pb-2 text-[10px] uppercase text-[#8E8A80]">
            <span className="flex items-center space-x-1.5">
              <span className="status-pulse scale-75"></span>
              <span className="tracking-wide">Live Feed</span>
            </span>
            <span className="tracking-widest">PELUDOS-OS</span>
          </div>

          <div className="flex-1 flex items-start text-[#C2BEB5] font-light">
            <span className="text-accent mr-2 font-bold">&gt;</span>
            <p className="leading-relaxed">
              {displayText}
              <span className={`inline-block w-1.5 h-3.5 bg-accent ml-1 ${typing ? 'opacity-100' : 'animate-pulse'}`}></span>
            </p>
          </div>

          <div className="text-[9px] text-[#8E8A80] text-right mt-2">
            Status: Hospedagem Ativa
          </div>
        </div>
      </div>

      <div className="border-t border-dark/5 pt-4 text-[10px] text-dark/50 font-mono flex items-center justify-between">
        <span>Updates de rotina</span>
        <span>(31) 98565-7311</span>
      </div>
    </div>
  );
}

/**
 * FEATURE CARD 3: Cursor Protocol Scheduler (Simulador de Reserva/Rotina)
 */
function FeatureCardScheduler() {
  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const [selectedDay, setSelectedDay] = useState(2); // Inicia na terça (T)
  const [status, setStatus] = useState('Reservar Vaga');
  const cursorRef = useRef(null);

  // Simulação de animação do cursor no clique
  const triggerSimulation = () => {
    if (!cursorRef.current) return;

    // Reinicia o status
    setStatus('Selecionando...');
    
    // Animação GSAP para o cursor mover, clicar e salvar
    const tl = gsap.timeline({
      onComplete: () => {
        // Altera o dia selecionado randomicamente entre 1 e 5
        const nextDay = Math.floor(Math.random() * 5) + 1;
        setSelectedDay(nextDay);
        setStatus('Vaga Solicitada!');
        setTimeout(() => setStatus('Reservar Vaga'), 2000);
      }
    });

    // Anima o ponteiro do mouse
    tl.to(cursorRef.current, { x: 40, y: -20, duration: 0.6, ease: 'power2.out' })
      .to(cursorRef.current, { scale: 0.85, duration: 0.1, yoyo: true, repeat: 1 })
      .to(cursorRef.current, { x: -20, y: 35, duration: 0.6, ease: 'power2.inOut' });
  };

  useEffect(() => {
    // Executa a cada 5 segundos
    const timer = setInterval(() => {
      triggerSimulation();
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-[#EAE7DC] border border-cream-dark/60 rounded-[2.5rem] p-8 flex flex-col justify-between min-h-[420px] shadow-sm feature-card relative overflow-hidden">
      <div>
        <span className="bg-[#2E4036]/10 text-primary text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full font-bold">
          Micro-UI: Protocol Scheduler
        </span>
        <h3 className="text-xl font-heading font-black mt-4 mb-2">Simulador de Agendamento</h3>
        <p className="text-dark/70 text-xs font-light leading-relaxed mb-6">
          Verifique a rotina e disponibilidade da semana. Adaptação rápida em feriados e finais de semana.
        </p>

        {/* Grade do Calendário */}
        <div className="bg-background rounded-2xl p-5 border border-cream-dark/50 relative shadow-sm">
          
          {/* Cursor SVG Simulado */}
          <div 
            ref={cursorRef}
            className="absolute z-30 pointer-events-none transition-all duration-300"
            style={{ top: '65%', left: '45%' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5.63604 5.63604L19.0711 9.07107L13.7071 11.2929L19.0711 16.6569L16.6569 19.0711L11.2929 13.7071L9.07107 19.0711L5.63604 5.63604Z" fill="#CC5833" stroke="#FAF8F5" strokeWidth="2" strokeLinejoin="round"/>
            </svg>
          </div>

          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-mono font-bold text-dark/50 uppercase">Calendário Creche/Hotel</span>
            <span className="text-[10px] font-mono bg-[#CC5833]/15 text-accent px-2 py-0.5 rounded font-bold">Disponível</span>
          </div>

          {/* Grid de dias da semana */}
          <div className="grid grid-cols-7 gap-2 text-center mb-6">
            {days.map((day, idx) => {
              const isSelected = idx === selectedDay;
              return (
                <button
                  key={idx}
                  onClick={() => setSelectedDay(idx)}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono text-xs font-bold transition-all ${
                    isSelected 
                      ? 'bg-accent text-background scale-110 shadow-md shadow-accent/25' 
                      : 'bg-[#EAE7DC] text-dark/60 hover:bg-[#EAE7DC]/80'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          {/* Mini Status Box */}
          <div className="text-[10px] font-mono text-dark/70 bg-[#EAE7DC]/40 p-2.5 rounded-lg border border-cream-dark/30">
            {selectedDay === 0 || selectedDay === 6 ? (
              <span className="flex items-center"><span className="w-1.5 h-1.5 rounded-full bg-accent mr-2"></span>Hotel Domiciliar Ativo (Fim de Semana)</span>
            ) : (
              <span className="flex items-center"><span className="w-1.5 h-1.5 rounded-full bg-primary mr-2"></span>Creche & Hotel (Vagas Abertas)</span>
            )}
          </div>
        </div>
      </div>

      <button 
        onClick={triggerSimulation}
        className="btn-magnetic w-full py-3 rounded-full bg-accent hover:bg-accent-light text-background font-mono text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-md shadow-accent/10"
      >
        <span>{status}</span>
        <Calendar size={12} />
      </button>
    </div>
  );
}
