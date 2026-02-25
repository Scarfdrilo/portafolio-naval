"use client";

import { useState, useEffect } from "react";

// ============ EDITA TU INFORMACIÓN AQUÍ ============
const PROFILE = {
  name: "Tu Nombre",
  title: "Ingeniero Naval",
  subtitle: "Web3 Developer • Emprendedor • Maker",
  email: "tu@email.com",
  phone: "+52 123 456 7890",
  location: "México",
  linkedin: "https://linkedin.com/in/tu-perfil",
  github: "https://github.com/tu-usuario",
  twitter: "https://twitter.com/tu-usuario",
  
  // Descripción corta para el hero
  heroDescription: "Construyendo el futuro desde el mar hasta la blockchain. Ingeniero naval de profesión, desarrollador web3 por pasión, emprendedor por convicción.",
  
  // Sobre mí (texto más largo)
  aboutMe: `Soy un ingeniero naval con una pasión por la tecnología y la innovación. 
  Mi carrera combina el diseño y construcción de embarcaciones con el desarrollo de 
  soluciones tecnológicas en web3.
  
  En mis tiempos libres, desarrollo proyectos blockchain y smart contracts. 
  También manejo dos negocios: uno físico y otro virtual, donde aplico mis conocimientos 
  de mecánica, electrónica y diseño.
  
  Me especializo en encontrar soluciones creativas a problemas complejos, 
  combinando ingeniería tradicional con tecnologías emergentes.`,
  
  // Experiencia en años
  experience: {
    naval: "5+",
    web3: "3+",
    business: "4+",
    making: "8+"
  }
};

const SKILLS = [
  {
    category: "Ingeniería Naval",
    icon: "🚢",
    color: "green",
    items: ["Diseño de embarcaciones", "Arquitectura naval", "Sistemas marinos", "Normativas IMO", "Cálculo estructural"]
  },
  {
    category: "Desarrollo Web3",
    icon: "⛓️",
    color: "pink",
    items: ["Smart Contracts", "Solidity", "DeFi", "NFTs", "dApps", "Ethereum/Polygon"]
  },
  {
    category: "Mecánica & Electrónica",
    icon: "⚙️",
    color: "gray",
    items: ["Sistemas mecánicos", "Circuitos", "Arduino/ESP32", "Automatización", "Mantenimiento"]
  },
  {
    category: "Diseño & Negocios",
    icon: "💼",
    color: "green",
    items: ["CAD/CAM", "Prototipado", "E-commerce", "Marketing digital", "Gestión de proyectos"]
  }
];

const PROJECTS = [
  {
    title: "Proyecto Naval",
    description: "Diseño y supervisión de construcción de embarcaciones menores para uso comercial y recreativo.",
    tags: ["Naval", "Diseño", "Ingeniería"],
    color: "green"
  },
  {
    title: "DApp Web3",
    description: "Desarrollo de aplicación descentralizada para gestión de activos digitales y NFTs.",
    tags: ["Blockchain", "Solidity", "React"],
    color: "pink"
  },
  {
    title: "Negocio Físico",
    description: "Empresa de servicios técnicos especializados en mecánica y electrónica.",
    tags: ["Emprendimiento", "Servicios", "Técnico"],
    color: "gray"
  },
  {
    title: "E-commerce Virtual",
    description: "Tienda online de productos especializados con logística automatizada.",
    tags: ["E-commerce", "Digital", "Automatización"],
    color: "pink"
  }
];

// ============ FIN DE ZONA EDITABLE ============

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      
      const sections = ["home", "about", "skills", "projects", "contact"];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrollY > 50 ? "bg-[#1A1A1A]/90 backdrop-blur-md shadow-lg" : ""
      }`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#home" className="text-xl font-bold gradient-text">
            {PROFILE.name.split(" ")[0]}
          </a>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            {["home", "about", "skills", "projects", "contact"].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className={`capitalize transition-colors hover:text-[#D4A5A5] ${
                  activeSection === item ? "text-[#4A7C59]" : "text-[#8A8A8A]"
                }`}
              >
                {item === "home" ? "Inicio" : 
                 item === "about" ? "Sobre mí" :
                 item === "skills" ? "Habilidades" :
                 item === "projects" ? "Proyectos" : "Contacto"}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#2D2D2D] border-t border-[#4A4A4A]">
            {["home", "about", "skills", "projects", "contact"].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                onClick={() => setIsMenuOpen(false)}
                className="block px-6 py-3 capitalize hover:bg-[#4A4A4A] transition-colors"
              >
                {item === "home" ? "Inicio" : 
                 item === "about" ? "Sobre mí" :
                 item === "skills" ? "Habilidades" :
                 item === "projects" ? "Proyectos" : "Contacto"}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#2D5A47]/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#D4A5A5]/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#2D5A47]/5 rounded-full blur-3xl animate-pulse"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className="animate-fade-in-up">
            <p className="text-[#4A7C59] text-sm md:text-base tracking-[0.3em] uppercase mb-4">
              Bienvenido a mi portafolio
            </p>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in-up delay-100">
            <span className="text-[#FAFAFA]">Soy </span>
            <span className="gradient-text">{PROFILE.name}</span>
          </h1>
          
          <h2 className="text-xl md:text-2xl text-[#D4A5A5] mb-4 animate-fade-in-up delay-200">
            {PROFILE.title}
          </h2>
          
          <p className="text-[#8A8A8A] text-sm md:text-base mb-8 animate-fade-in-up delay-300">
            {PROFILE.subtitle}
          </p>
          
          <p className="text-[#E5E5E5] max-w-2xl mx-auto mb-12 leading-relaxed animate-fade-in-up delay-400">
            {PROFILE.heroDescription}
          </p>

          <div className="flex flex-wrap justify-center gap-4 animate-fade-in-up delay-500">
            <a
              href="#contact"
              className="px-8 py-3 bg-gradient-to-r from-[#2D5A47] to-[#4A7C59] rounded-full font-medium hover:shadow-lg hover:shadow-[#2D5A47]/30 transition-all hover:-translate-y-1"
            >
              Contáctame
            </a>
            <a
              href="#projects"
              className="px-8 py-3 border border-[#D4A5A5] rounded-full font-medium hover:bg-[#D4A5A5]/10 transition-all hover:-translate-y-1"
            >
              Ver proyectos
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
            <svg className="w-6 h-6 text-[#8A8A8A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image placeholder / Stats */}
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-[#2D5A47] to-[#D4A5A5] rounded-2xl p-1">
                <div className="w-full h-full bg-[#1A1A1A] rounded-2xl flex items-center justify-center">
                  <div className="grid grid-cols-2 gap-6 p-8">
                    <div className="text-center">
                      <p className="text-3xl md:text-4xl font-bold text-[#4A7C59]">{PROFILE.experience.naval}</p>
                      <p className="text-[#8A8A8A] text-sm">Años Naval</p>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl md:text-4xl font-bold text-[#D4A5A5]">{PROFILE.experience.web3}</p>
                      <p className="text-[#8A8A8A] text-sm">Años Web3</p>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl md:text-4xl font-bold text-[#E5E5E5]">{PROFILE.experience.business}</p>
                      <p className="text-[#8A8A8A] text-sm">Años Negocios</p>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl md:text-4xl font-bold text-[#4A7C59]">{PROFILE.experience.making}</p>
                      <p className="text-[#8A8A8A] text-sm">Años Maker</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Floating decoration */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#D4A5A5]/20 rounded-full blur-xl animate-float"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#2D5A47]/20 rounded-full blur-xl animate-float delay-200"></div>
            </div>

            {/* Content */}
            <div>
              <p className="text-[#4A7C59] text-sm tracking-[0.2em] uppercase mb-2">Sobre mí</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Conoce mi <span className="gradient-text">historia</span>
              </h2>
              <div className="text-[#E5E5E5] leading-relaxed space-y-4">
                {PROFILE.aboutMe.split('\n\n').map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              
              <div className="mt-8 flex flex-wrap gap-4">
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[#8A8A8A] hover:text-[#4A7C59] transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  LinkedIn
                </a>
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[#8A8A8A] hover:text-[#D4A5A5] transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                  GitHub
                </a>
                <a href={PROFILE.twitter} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[#8A8A8A] hover:text-[#4A7C59] transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                  Twitter/X
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 md:py-32 px-6 bg-[#2D2D2D]/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#D4A5A5] text-sm tracking-[0.2em] uppercase mb-2">Mis habilidades</p>
            <h2 className="text-3xl md:text-4xl font-bold">
              Lo que <span className="gradient-text">sé hacer</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKILLS.map((skill, index) => (
              <div
                key={index}
                className={`glass rounded-2xl p-6 hover-lift ${
                  skill.color === "green" ? "hover:border-[#4A7C59]/50" :
                  skill.color === "pink" ? "hover:border-[#D4A5A5]/50" :
                  "hover:border-[#8A8A8A]/50"
                }`}
              >
                <div className="text-4xl mb-4">{skill.icon}</div>
                <h3 className={`text-lg font-semibold mb-4 ${
                  skill.color === "green" ? "text-[#4A7C59]" :
                  skill.color === "pink" ? "text-[#D4A5A5]" :
                  "text-[#E5E5E5]"
                }`}>
                  {skill.category}
                </h3>
                <ul className="space-y-2">
                  {skill.items.map((item, i) => (
                    <li key={i} className="text-[#8A8A8A] text-sm flex items-center gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        skill.color === "green" ? "bg-[#4A7C59]" :
                        skill.color === "pink" ? "bg-[#D4A5A5]" :
                        "bg-[#8A8A8A]"
                      }`}></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 md:py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#4A7C59] text-sm tracking-[0.2em] uppercase mb-2">Mi trabajo</p>
            <h2 className="text-3xl md:text-4xl font-bold">
              Proyectos <span className="gradient-text">destacados</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {PROJECTS.map((project, index) => (
              <div
                key={index}
                className={`group relative rounded-2xl overflow-hidden hover-lift ${
                  project.color === "green" ? "bg-gradient-to-br from-[#2D5A47]/20 to-[#1A3D2F]/20" :
                  project.color === "pink" ? "bg-gradient-to-br from-[#D4A5A5]/20 to-[#C48B8B]/20" :
                  "bg-gradient-to-br from-[#4A4A4A]/20 to-[#2D2D2D]/20"
                }`}
              >
                <div className="p-8">
                  <div className={`w-12 h-12 rounded-xl mb-6 flex items-center justify-center ${
                    project.color === "green" ? "bg-[#2D5A47]" :
                    project.color === "pink" ? "bg-[#D4A5A5]" :
                    "bg-[#4A4A4A]"
                  }`}>
                    <span className="text-xl">
                      {index === 0 ? "🚢" : index === 1 ? "⛓️" : index === 2 ? "🏪" : "🛒"}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 group-hover:gradient-text transition-all">
                    {project.title}
                  </h3>
                  
                  <p className="text-[#8A8A8A] mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className={`px-3 py-1 text-xs rounded-full ${
                          project.color === "green" ? "bg-[#2D5A47]/30 text-[#4A7C59]" :
                          project.color === "pink" ? "bg-[#D4A5A5]/30 text-[#D4A5A5]" :
                          "bg-[#4A4A4A]/30 text-[#8A8A8A]"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 px-6 bg-[#2D2D2D]/30">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#D4A5A5] text-sm tracking-[0.2em] uppercase mb-2">Contacto</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            ¿Tienes un <span className="gradient-text">proyecto en mente</span>?
          </h2>
          <p className="text-[#8A8A8A] mb-12 max-w-2xl mx-auto">
            Estoy disponible para proyectos de ingeniería naval, desarrollo web3, 
            consultoría técnica o colaboraciones. ¡Hablemos!
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <a href={`mailto:${PROFILE.email}`} className="glass rounded-2xl p-6 hover-lift hover:border-[#4A7C59]/50">
              <div className="text-3xl mb-4">📧</div>
              <p className="text-[#8A8A8A] text-sm mb-2">Email</p>
              <p className="text-[#4A7C59] font-medium">{PROFILE.email}</p>
            </a>
            
            <a href={`tel:${PROFILE.phone}`} className="glass rounded-2xl p-6 hover-lift hover:border-[#D4A5A5]/50">
              <div className="text-3xl mb-4">📱</div>
              <p className="text-[#8A8A8A] text-sm mb-2">Teléfono</p>
              <p className="text-[#D4A5A5] font-medium">{PROFILE.phone}</p>
            </a>
            
            <div className="glass rounded-2xl p-6 hover-lift hover:border-[#E5E5E5]/50">
              <div className="text-3xl mb-4">📍</div>
              <p className="text-[#8A8A8A] text-sm mb-2">Ubicación</p>
              <p className="text-[#E5E5E5] font-medium">{PROFILE.location}</p>
            </div>
          </div>

          <a
            href={`mailto:${PROFILE.email}?subject=Proyecto%20-%20Contacto%20desde%20Portafolio`}
            className="inline-block px-12 py-4 bg-gradient-to-r from-[#2D5A47] to-[#4A7C59] rounded-full font-medium text-lg hover:shadow-lg hover:shadow-[#2D5A47]/30 transition-all hover:-translate-y-1"
          >
            Envíame un mensaje
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-[#2D2D2D]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#8A8A8A] text-sm">
            © 2024 {PROFILE.name}. Todos los derechos reservados.
          </p>
          <div className="flex gap-4">
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="text-[#8A8A8A] hover:text-[#4A7C59] transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="text-[#8A8A8A] hover:text-[#D4A5A5] transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
            </a>
            <a href={PROFILE.twitter} target="_blank" rel="noopener noreferrer" className="text-[#8A8A8A] hover:text-[#4A7C59] transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
