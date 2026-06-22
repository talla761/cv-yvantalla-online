import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, Linkedin, Github, Download, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const experienceRef = useRef(null);
  const skillsRef = useRef(null);
  const contactRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Animation
      gsap.from('.hero-element', {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.2
      });

      // About Animation
      gsap.from('.about-element', {
        scrollTrigger: {
          trigger: aboutRef.current,
          start: 'top 80%',
        },
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out'
      });

      // Experience Timeline Animation
      gsap.utils.toArray('.timeline-card').forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
          x: i % 2 === 0 ? -50 : 50,
          opacity: 0,
          duration: 1,
          ease: 'power3.out'
        });
      });

      // Skills Animation
      gsap.utils.toArray('.skill-card').forEach((card) => {
        const circle = card.querySelector('.skill-circle');
        const percentText = card.querySelector('.skill-percent');
        const targetPercent = parseInt(card.dataset.percent, 10);
        
        gsap.to(circle, {
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
          strokeDashoffset: 251.2 - (251.2 * targetPercent) / 100,
          duration: 1.5,
          ease: 'power2.inOut'
        });

        gsap.to(percentText, {
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
          innerText: targetPercent,
          duration: 1.5,
          snap: { innerText: 1 },
          ease: 'power2.inOut'
        });
        
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out'
        });
      });
      
      // Education Animation
      gsap.from('.edu-card', {
        scrollTrigger: {
          trigger: '.edu-section',
          start: 'top 85%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      });
      
      // Contact Animation
      gsap.from('.contact-element', {
        scrollTrigger: {
          trigger: contactRef.current,
          start: 'top 80%',
        },
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out'
      });
      
    });
    return () => ctx.revert();
  }, []);

  const experiences = [
    {
      period: "janv. 2025 - aujourd'hui",
      title: "Analyste programmeur Full-Stack .NET",
      company: "Davidson Canada (Client: Revenu Québec)",
      desc: "Estimation et découpage des user stories. Analyse, développement et livraison incrémentale. Rédaction de la documentation fonctionnelle et exécution des tests. Compétences : .NET Core, Oracle Database."
    },
    {
      period: "oct. 2023 - févr. 2025",
      title: "Programmeur SQL Intermédiaire",
      company: "ÉQUIMAF (Client: Retraite Québec)",
      desc: "Analyse des besoins clients et élaboration de stratégies d'extraction. Programmation SQL et rapports SSRS. Validation technique et résolution d'anomalies en production. Compétences : SQL Server, Scrum, LINQ."
    },
    {
      period: "mars 2021 - mai 2023",
      title: "Analyste programmeur",
      company: "FTECH (InsMaSoft)",
      desc: "Recueil des besoins, analyse, modélisation UML et création de BD. Développement de modules web architecture 3-tiers (ASP.NET/C#), tests et soutien. Compétences : ASP.NET, C#, Entity Framework, jQuery."
    }
  ];

  const skills = [
    { name: ".NET Core", percent: 95 },
    { name: "SQL Server", percent: 90 },
    { name: "C# / ASP.NET", percent: 90 },
    { name: "React / JS", percent: 80 },
    { name: "Agile / Scrum", percent: 85 }
  ];

  return (
    <div className="min-h-screen bg-primary overflow-x-hidden text-dark">
      {/* Navbar */}
      <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 rounded-[2rem] px-6 py-3 flex items-center gap-8 ${scrolled ? 'bg-background/80 backdrop-blur-xl border border-dark/5 shadow-lg' : 'bg-transparent'}`}>
        <div className="font-mono font-bold text-xl tracking-tighter">YT.</div>
        <div className="hidden md:flex items-center gap-6 font-sans text-sm font-medium">
          <a href="#about" className="hover:-translate-y-px transition-transform">À propos</a>
          <a href="#experience" className="hover:-translate-y-px transition-transform">Expérience</a>
          <a href="#skills" className="hover:-translate-y-px transition-transform">Compétences</a>
          <a href="#contact" className="hover:-translate-y-px transition-transform">Contact</a>
        </div>
        <a href="/CV_Placeholder.pdf" download className="bg-accent text-white px-5 py-2 rounded-full text-sm font-medium flex items-center gap-2 hover:scale-[1.03] transition-transform" style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}>
          <Download size={16} /> CV
        </a>
      </nav>

      {/* Hero */}
      <section ref={heroRef} className="h-[100dvh] flex flex-col justify-center items-center text-center px-4 relative">
        <div className="hero-element mb-8">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-dark/5 flex items-center justify-center border-2 border-accent/20 mx-auto overflow-hidden">
            <span className="text-4xl font-sans font-bold text-dark/30">YT</span>
          </div>
        </div>
        <h1 className="hero-element text-5xl md:text-7xl font-sans font-bold tracking-tight mb-4 uppercase text-dark">
          Yvan Le Doux<br/>Feugaing Talla
        </h1>
        <h2 className="hero-element font-mono text-xl md:text-2xl text-accent mb-8">
          &lt; Analyste programmeur fullstack C#/.Net /&gt;
        </h2>
        <div className="hero-element flex flex-wrap justify-center items-center gap-4 font-mono text-sm text-dark/70 mb-12">
          <span>[ 4+ ans d'expérience ]</span>
          <span className="text-accent/30 hidden md:inline">|</span>
          <span>[ 10+ projets ]</span>
          <span className="text-accent/30 hidden md:inline">|</span>
          <span>[ Canada ]</span>
        </div>
        <div className="hero-element flex flex-col sm:flex-row items-center gap-4">
          <a href="/CV_Placeholder.pdf" download className="bg-accent text-white px-8 py-4 rounded-[2rem] font-medium flex items-center justify-center gap-2 hover:scale-[1.03] transition-transform shadow-lg shadow-accent/20 w-full sm:w-auto" style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}>
            Télécharger CV <Download size={18} />
          </a>
          <a href="#contact" className="border-2 border-dark/20 text-dark px-8 py-4 rounded-[2rem] font-medium hover:bg-dark hover:text-white transition-colors hover:scale-[1.03] w-full sm:w-auto" style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}>
            Me contacter
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" ref={aboutRef} className="py-24 px-6 md:px-12 max-w-7xl mx-auto bg-background rounded-[3rem] my-12 border border-dark/5">
        <div className="grid md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-4 about-element">
            <h2 className="font-serif italic text-5xl md:text-6xl text-dark">À propos</h2>
          </div>
          <div className="md:col-span-1 hidden md:flex justify-center about-element">
            <div className="w-[2px] h-32 bg-accent/20 rounded-full"></div>
          </div>
          <div className="md:col-span-7 about-element">
            <p className="font-sans text-xl leading-relaxed text-dark/80">
              Développeur backend et full-stack, je conçois des applications fiables, performantes et évolutives, en mettant l’accent sur la qualité du code et la compréhension des besoins métier. Mon approche est directe, structurée et orientée résultats.
            </p>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" ref={experienceRef} className="py-32 px-4 md:px-12 max-w-5xl mx-auto overflow-hidden">
        <h2 className="font-sans font-bold text-4xl mb-24 text-center uppercase tracking-tight">Timeline</h2>
        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-accent/20 -translate-x-1/2"></div>
          
          <div className="space-y-24">
            {experiences.map((exp, i) => (
              <div key={i} className={`timeline-card relative flex flex-col md:flex-row items-center justify-between ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="hidden md:block md:w-[45%]"></div>
                
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-accent -translate-x-1/2 mt-6 md:mt-0 shadow-[0_0_15px_rgba(37,99,235,0.5)] z-10"></div>
                
                <div className="w-full md:w-[45%] pl-12 md:pl-0">
                  <div className="bg-background p-8 rounded-[2rem] shadow-sm border border-dark/5 hover:shadow-md hover:scale-[1.01] transition-all duration-300">
                    <div className="font-mono text-accent text-sm mb-4 bg-accent/5 inline-block px-4 py-1.5 rounded-full border border-accent/10">{exp.period}</div>
                    <h3 className="font-sans font-bold text-xl mb-1">{exp.title}</h3>
                    <div className="font-sans text-dark/60 mb-5 font-medium">{exp.company}</div>
                    <p className="font-sans text-sm text-dark/80 leading-relaxed">{exp.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Grid */}
      <section id="skills" ref={skillsRef} className="py-32 px-4 md:px-12 max-w-6xl mx-auto">
        <h2 className="font-sans font-bold text-4xl mb-16 text-center uppercase tracking-tight">Maitrise</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {skills.map((skill, i) => (
            <div key={i} data-percent={skill.percent} className="skill-card bg-background rounded-[2rem] p-6 flex flex-col items-center justify-center text-center shadow-sm border border-dark/5">
              <div className="relative w-20 h-20 md:w-24 md:h-24 mb-4">
                {/* Background Circle */}
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-dark/5" />
                  <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="6" fill="transparent" strokeDasharray="251.2" strokeDashoffset="251.2" strokeLinecap="round" className="skill-circle text-accent" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center font-mono font-bold text-lg md:text-xl">
                  <span className="skill-percent">0</span>%
                </div>
              </div>
              <h3 className="font-mono text-xs md:text-sm font-bold">{skill.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="edu-section py-24 px-6 md:px-12 max-w-4xl mx-auto bg-dark text-background rounded-[3rem] my-20">
        <h2 className="font-serif italic text-4xl mb-12 text-center text-background/90">Fondations</h2>
        <div className="space-y-6">
          <div className="edu-card bg-white/5 border border-white/10 p-8 rounded-[2rem] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="font-sans font-bold text-xl mb-2">Génie Logiciel / Informatique</h3>
              <p className="text-background/60">Formation académique et continue</p>
            </div>
            <div className="font-mono text-accent bg-accent/10 px-4 py-2 rounded-full self-start">Certifications & Diplômes</div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" ref={contactRef} className="py-32 px-4 text-center max-w-3xl mx-auto">
        <h2 className="contact-element font-serif italic text-5xl md:text-6xl text-dark mb-12">Me contacter</h2>
        <div className="contact-element flex flex-wrap justify-center gap-4 md:gap-6 mb-16">
          <a href="mailto:contact@yvantalla.com" className="group flex items-center gap-3 bg-background px-6 py-4 rounded-full hover:-translate-y-1 transition-all duration-300 border border-dark/5">
            <Mail className="text-accent group-hover:scale-110 transition-transform" />
            <span className="hidden md:inline font-mono font-bold text-sm relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-[2px] after:bottom-0 after:left-0 after:bg-accent after:origin-bottom-right after:transition-transform after:duration-300 group-hover:after:scale-x-100 group-hover:after:origin-bottom-left">Email</span>
          </a>
          <a href="#" className="group flex items-center gap-3 bg-background px-6 py-4 rounded-full hover:-translate-y-1 transition-all duration-300 border border-dark/5">
            <Linkedin className="text-accent group-hover:scale-110 transition-transform" />
            <span className="hidden md:inline font-mono font-bold text-sm relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-[2px] after:bottom-0 after:left-0 after:bg-accent after:origin-bottom-right after:transition-transform after:duration-300 group-hover:after:scale-x-100 group-hover:after:origin-bottom-left">LinkedIn</span>
          </a>
          <a href="#" className="group flex items-center gap-3 bg-background px-6 py-4 rounded-full hover:-translate-y-1 transition-all duration-300 border border-dark/5">
            <Github className="text-accent group-hover:scale-110 transition-transform" />
            <span className="hidden md:inline font-mono font-bold text-sm relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-[2px] after:bottom-0 after:left-0 after:bg-accent after:origin-bottom-right after:transition-transform after:duration-300 group-hover:after:scale-x-100 group-hover:after:origin-bottom-left">GitHub</span>
          </a>
        </div>
        <div className="contact-element">
          <a href="mailto:contact@yvantalla.com" className="inline-flex items-center gap-3 bg-accent text-white px-10 py-5 rounded-[2.5rem] font-bold text-lg hover:scale-[1.03] transition-transform shadow-xl shadow-accent/20" style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}>
            Envoyer un message <ArrowRight size={20} />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-background pt-16 pb-8 px-8 rounded-t-[4rem] text-center">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="font-sans font-bold text-xl">YT.</div>
          <div className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded-full border border-white/5">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.6)]"></div>
            <span className="font-mono text-sm opacity-80">En ligne</span>
          </div>
        </div>
        <div className="mt-16 font-mono text-xs opacity-40">
          © {new Date().getFullYear()} — Fait avec le vibe coding.
        </div>
      </footer>
    </div>
  );
}
