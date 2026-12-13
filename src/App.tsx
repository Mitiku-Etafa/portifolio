/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Home,
  ExternalLink, 
  Code2, 
  Cpu, 
  Globe, 
  Layout, 
  Server, 
  ChevronRight, 
  Menu, 
  X,
  Send,
  Layers,
  Briefcase,
  GraduationCap,
  Calendar,
  Award,
  Plus,
  Sun,
  Moon
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-all duration-300 px-8 md:px-16 xl:px-24 py-4",
      isScrolled ? "bg-dark-bg/80 backdrop-blur-md border-b border-white/5 py-3" : "bg-transparent"
    )}>
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <motion.a 
          href="#"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-bold tracking-tighter flex items-center gap-2"
        >
          <div className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">MITIKU.DEV</div>
        </motion.a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, idx) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="nav-link"
            >
              {link.name}
            </motion.a>
          ))}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="btn-primary py-2 px-6"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Hire Me
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button className="text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-dark-bg border-b border-white/5 overflow-hidden"
          >
            <div className="flex flex-col gap-4 p-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium hover:text-brand-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <button 
                className="btn-primary w-full mt-2"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Hire Me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ profileImg, onImageClick, fileInputRef, onFileChange, isAdmin }: { 
   profileImg: string, 
   onImageClick: () => void, 
   fileInputRef: React.RefObject<HTMLInputElement>,
   onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
   isAdmin: boolean
 }) => {
  const words = ["Full-Stack", "UI/UX", "React", "Scalable"];
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 lg:pt-32">
      <div className="relative z-10 text-center lg:text-left px-8 md:px-16 xl:px-24 max-w-6xl mx-auto w-full grid lg:grid-cols-12 gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-12 flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-12"
        >
          {/* Hero Profile Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={cn(
              "relative w-40 h-40 md:w-48 md:h-48 shrink-0 group",
              isAdmin && "cursor-pointer"
            )}
            onClick={isAdmin ? onImageClick : undefined}
            title={isAdmin ? "Click to change profile image" : ""}
          >
            {isAdmin && (
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={onFileChange} 
              />
            )}
            <div className="absolute -inset-2 bg-gradient-to-r from-brand-primary to-brand-secondary rounded-full blur-xl opacity-40 group-hover:opacity-60 transition-opacity animate-pulse" />
            <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white/10 glass p-1">
              <img 
                src={profileImg} 
                alt="Mitiku Etafa" 
                className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
              {/* Upload overlay on hover */}
              {isAdmin && (
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-[10px] uppercase font-bold tracking-widest">
                  <Layers className="w-5 h-5 mb-1" />
                  Update Photo
                </div>
              )}
            </div>
            {/* Decorative orbit ring */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 border border-brand-primary/20 rounded-full border-dashed pointer-events-none"
            />
            {/* Plus Icon Button */}
            {isAdmin && (
              <div className="absolute bottom-2 right-2 w-10 h-10 bg-brand-primary rounded-full flex items-center justify-center border-2 border-dark-bg shadow-xl group-hover:scale-110 transition-transform">
                <Plus className="w-5 h-5 text-white" />
              </div>
            )}
          </motion.div>

          <div className="w-full">
          <h2 className="section-tag">// Hello, my name is</h2>
          <motion.h1 
            animate={{ 
              x: [-20, 20, -20],
              scale: [1, 1.02, 1]
            }}
            transition={{ 
              duration: 5, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="text-5xl md:text-7xl font-black mb-3 tracking-tight leading-none uppercase perspective-1000"
          >
            Mitiku <span className="text-gradient">Etafa</span>
          </motion.h1>
          <h3 className="text-xl md:text-3xl font-light text-gray-400 mb-6">
            <span className="text-brand-accent italic">{words[wordIdx]}</span> Developer
          </h3>
          <p className="text-base md:text-lg text-gray-400 max-w-2xl mb-8 leading-relaxed font-light">
            Building responsive web and mobile applications from frontend to backend, with a focus on scalable, user-friendly solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center lg:items-start gap-4">
            <button 
              className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              VIEW PROJECTS <ChevronRight className="w-4 h-4" />
            </button>
            <button 
              className="btn-secondary w-full sm:w-auto"
              onClick={() => {
                const link = document.createElement('a');
                link.href = '/MITIKU-ETAFA-ResumeS.pdf';
                link.download = 'MITIKU-ETAFA-ResumeS.pdf';
                link.click();
              }}
            >
              DOWNLOAD CV
            </button>
          </div>
          </div>
        </motion.div>

      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest">Scroll Down</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand-primary to-transparent" />
      </motion.div>
    </section>
  );
};

const SectionHeader = ({ title, subtitle, className, headingClassName, count }: { title: string, subtitle?: string, className?: string, headingClassName?: string, count?: string }) => (
  <div className={cn("mb-20", className)}>
    <div className="flex items-center gap-4 mb-4">
      {count && <span className="font-mono text-xs text-brand-primary opacity-40">{count}</span>}
      <motion.span 
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="section-tag mb-0 uppercase tracking-[0.3em] font-black"
      >
        // {title}
      </motion.span>
    </div>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className={cn("text-3xl md:text-5xl font-black uppercase tracking-tight leading-[0.95]", headingClassName)}
    >
      {subtitle}
    </motion.h2>
  </div>
);

const About = ({ profileImg }: { profileImg: string }) => {
  return (
    <section id="about" className="py-20 px-8 md:px-16 xl:px-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative group max-w-sm mx-auto w-full"
        >
          <div className="absolute -inset-4 bg-gradient-to-r from-brand-primary to-brand-secondary rounded-2xl blur-2xl opacity-20 group-hover:opacity-30 transition-all" />
          <div className="aspect-square rounded-2xl overflow-hidden glass relative">
            <img 
              src={profileImg} 
              alt="Profile" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-4 -right-4 glass p-4 rounded-2xl hidden md:block">
            <div className="text-2xl font-bold text-brand-primary">2023</div>
            <div className="text-xs text-gray-400">Software Engineering Program</div>
          </div>
        </motion.div>

        <div>
          <SectionHeader title="Discovery" subtitle="Behind the code" count="01" />
          <p className="text-gray-400 text-base leading-relaxed mb-6">
            I'm a Software Engineer and Full-Stack Developer experienced in building responsive applications from frontend to backend. I work with React, Next.js, Node.js, Express.js, MongoDB, and MySQL to create scalable, user-friendly, high-performance solutions.
          </p>
          <div className="grid grid-cols-2 gap-4 mb-8">
            {[
              { icon: Globe, label: "Dire Dawa, Ethiopia", title: "Location" },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-4 p-4 glass rounded-xl">
                <item.icon className="w-6 h-6 text-brand-primary mt-1" />
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">{item.title}</div>
                  <div className="font-semibold text-sm">{item.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Experience = () => {
   const experiences = [
     {
       company: "Afronex Tech Hub",
       role: "Full-Stack Developer",
       period: "Jun 2026 - Present",
       description: "Developing and maintaining web and mobile applications with React, Node.js, Next.js, TypeScript, and MongoDB. Building frontend components and backend APIs while testing, debugging, and improving features with the development team.",
       icon: Globe,
       color: "from-blue-500 to-cyan-500"
     },
     {
       company: "Self-Employed",
       role: "Freelance Full-Stack Developer & UI/UX Designer",
       period: "Jun 2025 - 2026",
       description: "Delivered custom web and mobile applications end to end for local and international clients. Built responsive interfaces and REST APIs with React, Next.js, TypeScript, and Node.js, while producing UI/UX designs, wireframes, and prototypes in Figma.",
       icon: Briefcase,
       color: "from-purple-500 to-pink-500"
     },
     {
       company: "Dire Dawa University",
       role: "B.Sc. in Software Engineering",
       period: "2023 - 2027",
       description: "Studying Software Engineering with a focus on full-stack development, database systems, software design, and modern application development.",
       icon: GraduationCap,
       color: "from-green-500 to-emerald-500"
     }
   ];

  return (
    <section id="experience" className="py-16 px-8 md:px-16 xl:px-24 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeader title="Chronicles" subtitle="Professional Odyssey" count="02" className="text-center md:text-left mb-10" headingClassName="text-2xl md:text-4xl" />
        
        <div className="relative mt-10">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-brand-primary via-brand-secondary to-transparent hidden md:block" />
          
          <div className="space-y-4">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={cn(
                  "flex flex-col md:flex-row items-center gap-8 md:gap-0",
                  idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                )}
              >
                {/* Content Card */}
                <div className="w-full md:w-[45%]">
                  <motion.div 
                    whileHover={{ scale: 1.02, rotateY: idx % 2 === 0 ? 5 : -5 }}
                    className="glass p-5 rounded-2xl relative group overflow-hidden border border-white/5 hover:border-brand-primary/30 transition-all duration-500"
                  >
                    <div className={cn("absolute top-0 left-0 w-1 h-full bg-gradient-to-b", exp.color)} />
                    <div className="flex items-center gap-4 mb-3">
                      <div className={cn("w-10 h-10 rounded-xl glass flex items-center justify-center bg-gradient-to-br opacity-80 group-hover:opacity-100 transition-opacity", exp.color)}>
                        <exp.icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold uppercase tracking-tight">{exp.role}</h4>
                        <div className="text-xs text-brand-primary font-mono">{exp.company}</div>
                      </div>
                    </div>
                    <p className="text-[13px] text-gray-400 font-light leading-relaxed mb-3">
                      {exp.description}
                    </p>
                    <div className="flex items-center gap-2 text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                      <Calendar className="w-3 h-3" />
                      {exp.period}
                    </div>
                  </motion.div>
                </div>

                {/* Center Node */}
                <div className="hidden md:flex w-[10%] justify-center relative z-10">
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    className={cn("w-4 h-4 rounded-full border-2 border-dark-bg relative", exp.color.replace('from-', 'bg-'))}
                  >
                    <div className={cn("absolute inset-0 rounded-full animate-ping opacity-40", exp.color.replace('from-', 'bg-'))} />
                  </motion.div>
                </div>

                {/* Empty Space for the other side */}
                <div className="hidden md:block w-[45%]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const categories = [
    {
      name: "Frontend",
      icon: Layout,
      skills: ["React.js", "Next.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Vite"]
    },
    {
      name: "Backend",
      icon: Server,
      skills: ["Node.js", "Express.js", "Python", "PHP", "Java", "REST APIs", "JWT & OAuth", "Prisma ORM"]
    },
    {
      name: "Data & Tools",
      icon: Cpu,
      skills: ["PostgreSQL", "MongoDB", "MySQL", "SQL", "Git", "GitHub", "Postman", "VS Code", "npm", "Vercel", "Render"]
    }
  ];

  return (
    <section id="skills" className="py-20 px-8 md:px-16 xl:px-24 bg-white/[0.02]">
      <div className="max-w-6xl mx-auto">
        <SectionHeader title="Technical Stack" subtitle="The weapons of choice" className="text-center" count="03" />
        
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-sm group relative overflow-hidden flex flex-col items-center text-center"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 blur-3xl -mr-16 -mt-16 group-hover:bg-brand-primary/10 transition-all" />
              <div className="w-14 h-14 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:border-brand-primary/50 transition-colors">
                <cat.icon className="w-7 h-7 text-brand-primary" />
              </div>
              <h3 className="text-lg font-black mb-5 uppercase tracking-widest">{cat.name}</h3>
              <div className="flex flex-wrap gap-2 justify-center">
                {cat.skills.map((skill) => (
                  <span key={skill} className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-sm text-[9px] uppercase font-bold tracking-[0.1em] text-gray-400 hover:text-white hover:bg-brand-primary/10 transition-all cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const [showAll, setShowAll] = useState(false);

  const projects = [
    {
      title: "High-School-Portal",
      desc: "A centralized web platform for managing student grades, attendance, and academic information, replacing manual school record management with role-based access for students, teachers, and parents.",
      tags: ["React.js", "Node.js", "Express.js", "MySQL", "REST APIs"],
      image: "/schoolpartal.png",
      link: "https://github.com/mitihans-1/High-school-portal"
    },
    {
      title: "Organization Member Management System",
      desc: "A multi-tenant platform for managing organizations, members, events, digital records, role-based authentication, and QR ID verification.",
      tags: ["React", "Node.js", "Express.js", "Prisma", "MongoDB"],
      image: "/ommsimage.jpg",
      link: "https://github.com/mitihans-1/organization-member-management"
    }
  ];

  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <section id="projects" className="py-20 px-8 md:px-16 xl:px-24">
      <div className="max-w-6xl mx-auto">
        <SectionHeader title="Portfolio" subtitle="Latest Creations" count="04" />
        
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {visibleProjects.map((project, idx) => (
            <ProjectCard key={project.title} project={project} idx={idx} />
          ))}
        </div>

        {projects.length > 3 && (
          <div className="mt-16 text-center">
            <button 
              className="btn-secondary group"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? "Show Less" : "View All Projects"} 
              <ChevronRight className={cn(
                "w-4 h-4 inline-block ml-1 transition-transform",
                showAll ? "rotate-90" : "group-hover:translate-x-1"
              )} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-8 md:px-16 xl:px-24">
      <div className="max-w-6xl mx-auto glass rounded-[2rem] p-6 md:p-10 relative overflow-hidden">
        {/* Background glow decoration */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-brand-primary/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-brand-secondary/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="grid lg:grid-cols-2 gap-8 relative z-10">
          <div>
            <SectionHeader title="Inquiry" subtitle="Let's build the future together" count="05" />
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              Have a project in mind or just want to chat? Reach out and I'll get back to you within 24 hours.
            </p>
            
            <div className="space-y-6">
              {[
                { icon: Mail, value: "mitikumitihans@gmail.com", label: "Email", link: "mailto:mitikumitihans@gmail.com" },
                { icon: Globe, value: "+251 967 059 553", label: "Phone", link: "tel:+251967059553" },
              ].map((item) => (
                <a key={item.label} href={item.link} target={item.link.startsWith('http') ? "_blank" : undefined} rel={item.link.startsWith('http') ? "noopener noreferrer" : undefined} className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl glass flex items-center justify-center group-hover:bg-brand-primary/20 transition-all">
                    <item.icon className="w-5 h-5 text-brand-primary" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-widest">{item.label}</div>
                    <div className="font-semibold">{item.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>

           <form 
             className="space-y-5 lg:p-8 p-6 glass rounded-sm relative" 
             action="https://formspree.io/f/xzdovnzv" 
             method="POST"
             target="_blank"
           >
            <div className="absolute top-0 right-0 p-4 font-mono text-[8px] opacity-20 uppercase tracking-widest hidden md:block">
              Secure Channel Encrypted
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-[0.2em] font-black text-gray-500 block">Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  placeholder="Your Name " 
                  required
                  className="w-full bg-white/[0.02] border border-white/10 rounded-sm px-4 py-3 focus:outline-none focus:border-brand-primary/50 transition-all text-white font-light" 
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-[0.2em] font-black text-gray-500 block">Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  placeholder="Your Email " 
                  required
                  className="w-full bg-white/[0.02] border border-white/10 rounded-sm px-4 py-3 focus:outline-none focus:border-brand-primary/50 transition-all text-white font-light" 
                />
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-[0.2em] font-black text-gray-500 block">Subject</label>
              <input 
                type="text" 
                name="subject"
                placeholder="Project Inquiry" 
                required
                className="w-full bg-white/[0.02] border border-white/10 rounded-sm px-4 py-3 focus:outline-none focus:border-brand-primary/50 transition-all text-white font-light" 
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] uppercase tracking-[0.2em] font-black text-gray-500 block">Message</label>
              <textarea 
                name="message"
                placeholder="Tell me about your project..." 
                rows={5} 
                required
                className="w-full bg-white/[0.02] border border-white/10 rounded-sm px-4 py-3 focus:outline-none focus:border-brand-primary/50 transition-all text-white font-light resize-none"
              ></textarea>
            </div>
            <button type="submit" className="btn-primary w-full flex items-center justify-center gap-3 py-4">
              Establish Connection <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 px-8 md:px-16 xl:px-24 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-[10px] text-gray-500 font-mono uppercase tracking-widest">
        <div>© 2026 Mitiku Etafa. All rights reserved.</div>
        <div className="flex items-center gap-6">
          <a href="#about" className="hover:text-brand-primary transition-colors">About</a>
          <a href="#experience" className="hover:text-brand-primary transition-colors">Experience</a>
          <a href="#projects" className="hover:text-brand-primary transition-colors">Projects</a>
          <a href="#contact" className="hover:text-brand-primary transition-colors">Contact</a>
          <span>Designed for the 2026 Web Standard</span>
        </div>
      </div>
    </footer>
  );
};

const FloatingDock = ({ theme, toggleTheme }: { theme: 'dark' | 'light', toggleTheme: () => void }) => (
  <nav className="floating-dock fixed bottom-4 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-1 rounded-full border p-2 backdrop-blur-xl" aria-label="Quick links">
    <a className="dock-item" href="#top" aria-label="Home" title="Home">
      <Home className="w-5 h-5" />
    </a>
    <span className="dock-divider" aria-hidden="true" />
    <a className="dock-item" href="https://github.com/Mitiku-Etafa" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
      <Github className="w-5 h-5" />
    </a>
    <a className="dock-item" href="https://www.linkedin.com/in/mitiku-etafa-a909803a8/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
      <Linkedin className="w-5 h-5" />
    </a>
    <a className="dock-item" href="#contact" aria-label="Go to contact section" title="Contact">
      <Mail className="w-5 h-5" />
    </a>
    <a className="dock-item" href="https://t.me/+251967059553" target="_blank" rel="noopener noreferrer" aria-label="Telegram" title="Telegram">
      <Send className="w-5 h-5" />
    </a>
    <span className="dock-divider" aria-hidden="true" />
    <button
      type="button"
      className="dock-item"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
    >
      {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </button>
  </nav>
);

const Services = () => {
  const services = [
    { title: "Full-Stack Development", icon: Server, desc: "Building responsive web and mobile applications with modern frontend and backend technologies." },
    { title: "UI/UX Design", icon: Layout, desc: "Creating clear interfaces, wireframes, and interactive prototypes for intuitive digital experiences." },
    { title: "REST APIs & Databases", icon: Cpu, desc: "Developing secure APIs and managing application data with SQL and NoSQL database systems." }
  ];

  return (
    <section className="py-20 px-8 md:px-16 xl:px-24 border-y border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8">
        {services.map((s, idx) => (
          <motion.div 
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="flex-1 group"
          >
            <div className="text-xs font-black text-brand-primary mb-4 opacity-50 font-mono tracking-widest">0{idx + 1}</div>
            <h4 className="text-xl font-black uppercase mb-3 group-hover:translate-x-2 transition-transform">{s.title}</h4>
            <p className="text-sm text-gray-500 font-light leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [profileImg, setProfileImg] = useState("https://images.stockcake.com/public/0/5/9/059abcd3-426e-4d69-9cdf-c0d353c63189_large/coder-at-work-stockcake.jpg");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setIsAdmin(params.get('admin') === 'true');
    const savedTheme = localStorage.getItem('portfolio-theme');
    setTheme(savedTheme === 'light' ? 'light' : 'dark');
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('light-theme', theme === 'light');
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => current === 'dark' ? 'light' : 'dark');
  };

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setProfileImg(url);
    }
  };

  return (
    <div id="top" className={cn("portfolio-shell relative min-h-screen selection:bg-brand-primary selection:text-white", theme === 'light' ? "theme-light" : "theme-dark")}>
      {/* Texture & Overlays */}
      <div className="noise" />
      
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brand-primary to-brand-secondary origin-left z-[70]"
        style={{ scaleX }}
      />
      
      <Navbar />
      
      <main className="relative z-10">
        <Hero 
          profileImg={profileImg} 
          onImageClick={handleImageClick} 
          fileInputRef={fileInputRef} 
          onFileChange={handleFileChange} 
          isAdmin={isAdmin}
        />
        
        {/* Decorative Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent flex items-center justify-center">
          <div className="w-2 h-2 bg-brand-primary rotate-45 mb-[1px]" />
        </div>

        <About profileImg={profileImg} />
        <Experience />
        <Services />
        <Skills />
        <Projects />
        <Contact />
      </main>
      
      <Footer />
      <FloatingDock theme={theme} toggleTheme={toggleTheme} />
    </div>
  );
}

const ProjectCard = ({ project, idx }: { project: any, idx: number }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setRotate({ x: y * 10, y: -x * 10 });
  };

  const resetRotate = () => setRotate({ x: 0, y: 0 });

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetRotate}
      style={{
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        transition: 'transform 0.1s ease-out'
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.1 }}
      className="glass rounded-sm overflow-hidden group cursor-pointer relative"
      onClick={() => project.link !== "#" && window.open(project.link, "_blank")}
    >
      <div className="aspect-[16/9] relative overflow-hidden">
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-brand-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center scale-75 group-hover:scale-100 transition-transform duration-500">
            <ExternalLink className="w-5 h-5 text-black" />
          </div>
        </div>
      </div>
      <div className="p-6 border-t border-white/5 bg-gradient-to-b from-transparent to-white/[0.02]">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag: string) => (
            <span key={tag} className="text-[9px] uppercase tracking-[0.2em] font-black text-brand-primary px-2 py-1 bg-brand-primary/10 rounded-sm">{tag}</span>
          ))}
        </div>
        <h3 className="text-lg font-bold mb-2 tracking-tight group-hover:text-brand-primary transition-colors uppercase">{project.title}</h3>
        <p className="text-xs text-gray-500 mb-6 line-clamp-2 leading-relaxed font-light">
          {project.desc}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex gap-4">
            <a href="https://github.com/mitihans-1" target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
              <Github className="w-5 h-5 text-gray-600 hover:text-white transition-all hover:scale-110" />
            </a>
            <a href={project.link} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
              <ExternalLink className="w-5 h-5 text-gray-600 hover:text-white transition-all hover:scale-110" />
            </a>
          </div>
          <motion.div 
            whileHover={{ x: 5 }}
            className="text-[10px] uppercase font-bold tracking-widest text-gray-400 group-hover:text-white transition-colors flex items-center gap-2"
          >
            Case Study <ChevronRight className="w-3 h-3" />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};
