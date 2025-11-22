import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { Menu, X, ArrowRight, Instagram, Twitter, Linkedin, Mail, ExternalLink, Camera, PenTool } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS, SITE_CONFIG, SOCIAL_LINKS } from './data';
import { ProjectCategory, Project } from './types';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/portfolio', label: 'Portfolio' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-50/90 backdrop-blur-md border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="font-serif text-2xl font-semibold tracking-tight">
          {SITE_CONFIG.name}
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm uppercase tracking-widest transition-colors hover:text-brand-accent ${
                location.pathname === link.path ? 'text-brand-black font-medium' : 'text-zinc-500'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-zinc-800">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-zinc-50 border-b border-zinc-200 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-lg font-serif ${
                    location.pathname === link.path ? 'text-brand-accent' : 'text-zinc-800'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-zinc-900 text-zinc-400 py-12 px-6 mt-auto">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="text-center md:text-left">
        <h3 className="text-white font-serif text-xl mb-2">{SITE_CONFIG.name}</h3>
        <p className="text-sm max-w-xs">{SITE_CONFIG.title}</p>
      </div>
      <div className="flex space-x-6">
        {SOCIAL_LINKS.map((link) => {
          const Icon = link.iconName === 'Instagram' ? Instagram :
                       link.iconName === 'Twitter' ? Twitter :
                       link.iconName === 'Linkedin' ? Linkedin : Mail;
          return (
            <a key={link.platform} href={link.url} target="_blank" rel="noreferrer" className="hover:text-brand-accent transition-colors">
              <Icon size={20} />
            </a>
          );
        })}
      </div>
      <div className="text-xs text-zinc-600">
        &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
      </div>
    </div>
  </footer>
);

const Button = ({ children, to, variant = 'primary' }: { children?: React.ReactNode; to: string; variant?: 'primary' | 'outline' }) => {
  const baseClass = "inline-flex items-center px-6 py-3 text-sm uppercase tracking-wider transition-all duration-300";
  const variants = {
    primary: "bg-zinc-900 text-white hover:bg-brand-accent hover:text-brand-black",
    outline: "border border-zinc-900 text-zinc-900 hover:bg-zinc-900 hover:text-white"
  };

  return (
    <Link to={to} className={`${baseClass} ${variants[variant]}`}>
      {children}
    </Link>
  );
};

// --- Pages ---

const HomePage = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="min-h-screen pt-20"
    >
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center bg-zinc-100 overflow-hidden">
        <div className="absolute inset-0 z-0">
           <img 
            src="https://picsum.photos/id/42/1920/1080" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-80 grayscale hover:grayscale-0 transition-all duration-[2s] ease-in-out" 
          /> 
          <div className="absolute inset-0 bg-black/20" />
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-sm md:text-base uppercase tracking-[0.3em] mb-4 font-light"
          >
            {SITE_CONFIG.title}
          </motion.p>
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif mb-8 leading-tight"
          >
            Crafting Visual <br/> <span className="italic text-brand-accent">Narratives</span>
          </motion.h1>
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col md:flex-row gap-4 justify-center"
          >
            <Link to="/portfolio" className="bg-white text-black px-8 py-3 uppercase tracking-widest text-xs md:text-sm hover:bg-brand-accent transition-colors">
              View Portfolio
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Introduction Snippet */}
      <section className="py-24 px-6 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-serif mb-6">Artistry meets Strategy</h2>
        <p className="text-zinc-600 leading-relaxed text-lg mb-10">
          I specialize in capturing honest moments through photography and building cohesive visual identities through graphic design. My work is driven by a passion for storytelling and minimal aesthetics.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
          <div className="flex flex-col items-center">
             <div className="bg-zinc-100 p-6 rounded-full mb-6">
                <Camera size={32} className="text-zinc-800" />
             </div>
             <h3 className="text-xl font-serif mb-2">Photography</h3>
             <p className="text-sm text-zinc-500">Editorial, Portrait, Landscape</p>
          </div>
          <div className="flex flex-col items-center">
             <div className="bg-zinc-100 p-6 rounded-full mb-6">
                <PenTool size={32} className="text-zinc-800" />
             </div>
             <h3 className="text-xl font-serif mb-2">Design</h3>
             <p className="text-sm text-zinc-500">Branding, Print, Digital</p>
          </div>
        </div>
      </section>

      {/* Featured Work Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
            <div className="flex justify-between items-end mb-12">
              <h2 className="text-3xl md:text-4xl font-serif">Selected Works</h2>
              <Link to="/portfolio" className="hidden md:flex items-center text-sm uppercase tracking-wider hover:text-brand-accent transition-colors gap-2">
                View All <ArrowRight size={16} />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PROJECTS.slice(0, 3).map((project) => (
                <Link key={project.id} to="/portfolio" className="group block relative overflow-hidden aspect-[4/5] bg-zinc-100">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <span className="text-brand-accent text-xs uppercase tracking-widest mb-2">{project.category}</span>
                    <h3 className="text-white font-serif text-2xl italic">{project.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
             <div className="mt-8 text-center md:hidden">
                <Button to="/portfolio" variant="outline">View All Projects</Button>
             </div>
        </div>
      </section>
    </motion.div>
  );
};

const PortfolioPage = () => {
  const [filter, setFilter] = useState<string>('All');
  
  const categories = ['All', ...Object.values(ProjectCategory)];
  
  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 px-6 min-h-screen"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-serif mb-6">Portfolio</h1>
          <p className="text-zinc-500 max-w-2xl mx-auto">A collection of my latest work across photography and design disciplines.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-xs md:text-sm uppercase tracking-widest px-4 py-2 rounded-full transition-all ${
                filter === cat 
                  ? 'bg-zinc-900 text-white' 
                  : 'bg-zinc-100 text-zinc-500 hover:bg-zinc-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="group cursor-pointer"
              >
                <div className="relative aspect-square bg-zinc-100 overflow-hidden mb-4">
                   <img 
                      src={project.imageUrl} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                   />
                   <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-serif group-hover:text-brand-accent transition-colors">{project.title}</h3>
                    <p className="text-xs text-zinc-400 uppercase tracking-wider mt-1">{project.category}</p>
                  </div>
                  <span className="text-zinc-300 text-sm">{project.year}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
            <div className="text-center py-20 text-zinc-400">
                No projects found in this category.
            </div>
        )}
      </div>
    </motion.div>
  );
};

const AboutPage = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 px-6 min-h-screen bg-zinc-50"
    >
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
           <div className="aspect-[3/4] bg-zinc-200 relative">
             <img 
              src="https://picsum.photos/id/338/800/1000" 
              alt="Portrait of the artist" 
              className="w-full h-full object-cover" 
             />
             <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-accent/20 -z-10 hidden md:block" />
           </div>
           <div>
             <h1 className="text-4xl md:text-5xl font-serif mb-8">Behind the Lens</h1>
             <p className="text-zinc-600 leading-relaxed mb-6">
               Hello, I'm {SITE_CONFIG.name}. I am a multidisciplinary creative based in San Francisco. With over 8 years of experience in photography and visual design, I help brands and individuals tell their unique stories.
             </p>
             <p className="text-zinc-600 leading-relaxed mb-8">
               My approach is grounded in the belief that design should be invisible, and photography should be felt. Whether I'm designing a brand identity or capturing a portrait, I strive for simplicity, elegance, and emotional resonance.
             </p>
             <div className="space-y-4">
                <h3 className="font-serif text-xl">Services</h3>
                <ul className="grid grid-cols-2 gap-2 text-sm text-zinc-500">
                    <li>• Art Direction</li>
                    <li>• Brand Identity</li>
                    <li>• Editorial Photography</li>
                    <li>• UI/UX Design</li>
                    <li>• Social Media Content</li>
                    <li>• Print Design</li>
                </ul>
             </div>
           </div>
        </div>

        {/* Experience/Awards Section - Optional */}
        <div className="border-t border-zinc-200 pt-16">
            <h2 className="text-2xl font-serif mb-8 text-center">Clients & Features</h2>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 grayscale opacity-60">
                {/* Mock logos using text for simplicity in this demo */}
                <span className="text-xl font-bold text-zinc-800">VOGUE</span>
                <span className="text-xl font-bold text-zinc-800">kinfolk</span>
                <span className="text-xl font-bold text-zinc-800">HYPEBEAST</span>
                <span className="text-xl font-bold text-zinc-800">AIGA</span>
                <span className="text-xl font-bold text-zinc-800">Monocle</span>
            </div>
        </div>
      </div>
    </motion.div>
  );
};

const ContactPage = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormState({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 px-6 min-h-screen bg-zinc-50"
    >
      <div className="max-w-2xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif mb-4">Let's Create Together</h1>
        <p className="text-zinc-500">Have a project in mind? I'd love to hear from you.</p>
      </div>

      <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 shadow-sm border border-zinc-100">
        {status === 'success' ? (
            <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 text-green-600 rounded-full mb-4">
                    <ExternalLink size={32} />
                </div>
                <h3 className="text-2xl font-serif mb-2">Message Sent!</h3>
                <p className="text-zinc-500">Thank you for reaching out. I'll get back to you within 48 hours.</p>
                <button onClick={() => setStatus('idle')} className="mt-8 text-sm underline text-zinc-800">Send another message</button>
            </div>
        ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                <label htmlFor="name" className="text-xs uppercase tracking-widest text-zinc-500">Name</label>
                <input
                    id="name"
                    type="text"
                    required
                    className="w-full bg-zinc-50 border-b border-zinc-200 p-3 focus:outline-none focus:border-zinc-900 transition-colors"
                    placeholder="Jane Doe"
                    value={formState.name}
                    onChange={e => setFormState({...formState, name: e.target.value})}
                />
                </div>
                <div className="space-y-2">
                <label htmlFor="email" className="text-xs uppercase tracking-widest text-zinc-500">Email</label>
                <input
                    id="email"
                    type="email"
                    required
                    className="w-full bg-zinc-50 border-b border-zinc-200 p-3 focus:outline-none focus:border-zinc-900 transition-colors"
                    placeholder="jane@example.com"
                    value={formState.email}
                    onChange={e => setFormState({...formState, email: e.target.value})}
                />
                </div>
            </div>
            <div className="space-y-2">
                <label htmlFor="message" className="text-xs uppercase tracking-widest text-zinc-500">Message</label>
                <textarea
                    id="message"
                    rows={6}
                    required
                    className="w-full bg-zinc-50 border-b border-zinc-200 p-3 focus:outline-none focus:border-zinc-900 transition-colors resize-none"
                    placeholder="Tell me about your project..."
                    value={formState.message}
                    onChange={e => setFormState({...formState, message: e.target.value})}
                />
            </div>
            <div className="flex justify-center">
                <button 
                    type="submit" 
                    disabled={status === 'submitting'}
                    className="bg-zinc-900 text-white px-12 py-4 uppercase tracking-widest text-sm hover:bg-brand-accent hover:text-brand-black transition-all disabled:opacity-50"
                >
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
            </div>
            </form>
        )}
      </div>
      
      <div className="mt-20 text-center">
        <p className="text-zinc-400 text-sm mb-6">Or connect via social media</p>
        <div className="flex justify-center gap-6">
            {SOCIAL_LINKS.map((link) => {
                 const Icon = link.iconName === 'Instagram' ? Instagram :
                              link.iconName === 'Twitter' ? Twitter :
                              link.iconName === 'Linkedin' ? Linkedin : Mail;
                return (
                    <a key={link.platform} href={link.url} className="p-4 border border-zinc-200 rounded-full hover:border-zinc-900 hover:text-zinc-900 text-zinc-400 transition-all">
                        <Icon size={20} />
                    </a>
                )
            })}
        </div>
      </div>
    </motion.div>
  );
};

const App = () => {
  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen bg-zinc-50 text-zinc-900">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;