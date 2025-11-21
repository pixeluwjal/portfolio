"use client";

import React from "react";
import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Cpu, 
  Database, 
  Wrench,
  Terminal,
  Twitter,
  FileText
} from "lucide-react";

// --- Data Configuration ---
const portfolioData = {
  name: "Ujwal Venkatesh",
  role: "Full-Stack Developer & AI Engineer",
  bio: "Building intelligent solutions by bridging the gap between code and cognition.",
  about: {
    description: "I am a passionate Engineering student focused on integrating Artificial Intelligence into real-world applications. With a strong foundation in the MERN stack and Machine Learning, I thrive on solving complex problems.",
    stats: "160+ DSA Problems Solved on LeetCode"
  },
  projects: [
    {
      title: "Prashne.ai",
      description: "An AI-Powered Real-time Interview Platform that conducts mock interviews and provides instant feedback using advanced LLMs and speech recognition.",
      tags: ["Next.js", "OpenAI API", "Tailwind", "Node.js", "WebRTC"],
      image: "/prashne.png",
      links: { 
        demo: "https://www.prashne.ai/", 
        github: "https://github.com/pixeluwjal/prashne-ai" 
      }
    },
    {
      title: "Expenzoid",
      description: "AI-Powered Bill Extractor & Expense Tracker. Uses advanced OCR and NLP to automatically parse receipts and categorize expenses with 95% accuracy.",
      tags: ["Python", "TensorFlow", "React", "MongoDB", "OCR"],
      image: "/expenzoid.png",
      links: { 
        demo: "https://expenzoide.vercel.app/", 
        github: "https://github.com/pixeluwjal/expenzoid" 
      }
    },
    {
      title: "AI Form Builder",
      description: "Intelligent form builder with AI-powered field suggestions, automatic validation, and smart response analysis using machine learning.",
      tags: ["Next.js", "AI Integration", "TypeScript", "MongoDB"],
      image: "/forms.png",
      links: { 
        demo: "https://test.ss.itmilanblr.co.in/", 
        github: "https://github.com/pixeluwjal/ai-form-builder" 
      }
    },
    {
      title: "Udyog Jagat",
      description: "A localized job portal connecting blue-collar workers with opportunities in their specific communities across India.",
      tags: ["MERN Stack", "Redux", "AWS", "Map Integration"],
      image: "/udyogjagat.png",
      links: { 
        demo: "https://test.udyog-jagat.itmilanblr.co.in/login", 
        github: "https://github.com/pixeluwjal/udyog-jagat" 
      }
    }
  ],
  skills: {
    frontend: [
      { name: "React.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
      { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg" },
      { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
      { name: "Redux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg" }
    ],
    backend: [
      { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
      { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
      { name: "REST APIs", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" }
    ],
    ai: [
      { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "TensorFlow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
      { name: "NLP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg" },
      { name: "OpenCV", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg" },
      { name: "LangChain", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
      { name: "LLMs", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg" }
    ],
    tools: [
      { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
      { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
      { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg" },
      { name: "Linux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" },
      { name: "Vercel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg" }
    ]
  },
  socials: {
    email: "mailto:ujwalvenkatesh@gmail.com",
    linkedin: "https://in.linkedin.com/in/ujwal-venkatesh-b85829326",
    github: "https://github.com/pixeluwjal/",
    leetcode: "https://leetcode.com/u/ujwal200/",
    twitter: "https://x.com/ujwal200"
  }
};

// --- Components ---

const SectionHeading = ({ children }: { children: React.ReactNode }) => (
  <motion.h2 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="text-3xl md:text-4xl font-bold mb-12 text-slate-100 border-l-4 border-cyan-400 pl-4 glow-cyan-sm"
  >
    {children}
  </motion.h2>
);

const BackgroundParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden -z-10">
      {[...Array(25)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
          initial={{
            x: Math.random() * 100 + "vw",
            y: Math.random() * 100 + "vh",
            scale: Math.random() * 0.3 + 0.1,
          }}
          animate={{
            y: [null, (Math.random() * 100 - 50) + "vh"],
            x: [null, (Math.random() * 100 - 50) + "vw"],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: Math.random() * 15 + 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            width: Math.random() * 100 + 20 + "px",
            height: Math.random() * 100 + 20 + "px",
            filter: "blur(20px)",
          }}
        />
      ))}
    </div>
  );
};

const FloatingOrbs = () => {
  return (
    <>
      {/* Large background orbs */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
    </>
  );
};

const LeetCodeStats = () => {
  return (
    <div className="relative w-full h-64 bg-gradient-to-br from-orange-500/10 to-yellow-500/10 rounded-xl overflow-hidden border border-orange-500/20 group">
      {/* LeetCode Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,161,22,0.1),transparent_70%)]"></div>
      
      {/* LeetCode Logo/Icon */}
      <div className="absolute top-6 left-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
            <Code2 className="w-6 h-6 text-white" />
          </div>
          <span className="text-white font-bold text-lg">LeetCode</span>
        </div>
      </div>

      {/* Stats */}
      <div className="absolute top-20 left-6 space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-green-400 font-mono text-sm">160+ Problems Solved</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          <span className="text-blue-400 font-mono text-sm">Active Daily</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
          <span className="text-purple-400 font-mono text-sm">Consistent Progress</span>
        </div>
      </div>

      {/* Coding Visualization */}
      <div className="absolute bottom-4 left-6 right-6">
        <div className="flex items-center justify-between text-xs text-orange-400/60 font-mono">
          <span>&lt;problem_solving&gt;</span>
          <span>{"{ }"}</span>
          <span>&lt;/algorithms&gt;</span>
        </div>
        <div className="w-full bg-orange-500/20 rounded-full h-2 mt-2 overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full"
            initial={{ width: "0%" }}
            whileInView={{ width: "85%" }}
            transition={{ duration: 2, delay: 0.5 }}
          />
        </div>
      </div>

      {/* Floating elements */}
      <motion.div 
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute top-8 right-8 w-4 h-4 bg-yellow-500 rounded-full opacity-60"
      />
      <motion.div 
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        className="absolute bottom-12 right-12 w-3 h-3 bg-orange-500 rounded-full opacity-40"
      />
    </div>
  );
};

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-300 selection:bg-cyan-500/30 overflow-hidden">
      
      {/* --- Hero Section --- */}
      <section className="relative h-screen flex flex-col justify-center px-6 md:px-20 max-w-7xl mx-auto">
        <BackgroundParticles />
        <FloatingOrbs />
        
        {/* Animated grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)] -z-5"></div>
        
        <div className="z-10 max-w-3xl">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-cyan-400 font-mono mb-4 text-lg flex items-center gap-2"
          >
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
            Hi, I'm
          </motion.p>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent"
          >
            {portfolioData.name}
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl md:text-4xl text-slate-400 font-semibold mb-6 h-[50px] sm:h-auto"
          >
            <Typewriter
              options={{
                strings: ['Full-Stack Developer', 'AI Engineer', 'Problem Solver', 'Tech Enthusiast'],
                autoStart: true,
                loop: true,
                deleteSpeed: 30,
                delay: 70,
              }}
            />
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-slate-400 max-w-xl mb-8 leading-relaxed"
          >
            {portfolioData.bio}
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <a href="#projects" className="px-6 py-3 bg-cyan-500 text-slate-950 font-bold rounded-lg hover:bg-cyan-400 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25">
              View My Work
            </a>
            <a href="#connect" className="px-6 py-3 border border-cyan-500 text-cyan-400 font-bold rounded-lg hover:bg-cyan-500/10 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/10">
              Get In Touch
            </a>
          </motion.div>

          {/* Social Links in Hero */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex gap-4 mt-8"
          >
            <SocialLink href={portfolioData.socials.github} icon={<Github size={20} />} label="GitHub" />
            <SocialLink href={portfolioData.socials.linkedin} icon={<Linkedin size={20} />} label="LinkedIn" />
            <SocialLink href={portfolioData.socials.twitter} icon={<Twitter size={20} />} label="Twitter" />
            <SocialLink href={portfolioData.socials.leetcode} icon={<Code2 size={20} />} label="LeetCode" />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-cyan-400 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-3 bg-cyan-400 rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>

      {/* --- About Section --- */}
      <section id="about" className="py-20 px-6 md:px-20 max-w-7xl mx-auto relative">
        <div className="absolute -inset-4 bg-gradient-to-r from-transparent via-cyan-500/5 to-transparent blur-3xl -z-10"></div>
        <SectionHeading>About Me</SectionHeading>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="text-lg text-slate-400 leading-relaxed space-y-4"
          >
            <p>{portfolioData.about.description}</p>
            <p>
              My journey involves constantly learning new technologies to build scalable web applications and intelligent AI systems that solve real-world problems.
            </p>
            
            {/* Stats */}
            <div className="flex flex-wrap gap-4 mt-6">
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-slate-900 border border-cyan-500/20 rounded-lg glow-cyan-sm">
                <Terminal className="text-cyan-500 w-5 h-5" />
                <span className="font-mono text-sm text-cyan-300">
                  {portfolioData.about.stats}
                </span>
              </div>
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-slate-900 border border-cyan-500/20 rounded-lg">
                <Cpu className="text-cyan-500 w-5 h-5" />
                <span className="font-mono text-sm text-cyan-300">
                  5+ AI Projects
                </span>
              </div>
            </div>
          </motion.div>
          
          {/* LeetCode Stats Visual */}
          <LeetCodeStats />
        </div>
      </section>

      {/* --- Projects Section --- */}
      <section id="projects" className="py-20 px-6 md:px-20 max-w-7xl mx-auto relative">
        <div className="absolute -inset-4 bg-gradient-to-l from-transparent via-blue-500/5 to-transparent blur-3xl -z-10"></div>
        <SectionHeading>Featured Projects</SectionHeading>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolioData.projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300 group hover:scale-[1.02] hover:shadow-xl hover:shadow-cyan-500/10"
              whileHover={{ y: -5 }}
            >
              {/* Project Image */}
              <div className="h-48 w-full bg-gradient-to-br from-slate-800 to-slate-900 relative overflow-hidden">
                <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage: `url(${project.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                >
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                </div>
                
                {/* Animated overlay */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10"></div>
                </div>
                
                {/* Project title overlay */}
                <div className="absolute bottom-4 left-6">
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span 
                      key={i} 
                      className="text-xs font-mono px-2 py-1 rounded bg-cyan-950/50 text-cyan-300 border border-cyan-900/50 hover:border-cyan-500/50 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a 
                    href={project.links.demo} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-cyan-500 text-slate-950 font-semibold rounded-lg hover:bg-cyan-400 transition-all duration-300 text-sm hover:scale-105"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                  <a 
                    href={project.links.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 border border-slate-700 text-slate-400 font-semibold rounded-lg hover:border-cyan-500 hover:text-cyan-400 transition-all duration-300 text-sm hover:scale-105"
                  >
                    <Github size={16} />
                    Source Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- Skills Section --- */}
      <section className="py-20 px-6 md:px-20 max-w-7xl mx-auto bg-slate-900/30 my-10 rounded-3xl relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-blue-500/5"></div>
        <SectionHeading>Technical Skills</SectionHeading>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <SkillCategory icon={<Code2 className="text-cyan-400" />} title="Frontend" skills={portfolioData.skills.frontend} color="cyan" />
          <SkillCategory icon={<Database className="text-blue-400" />} title="Backend" skills={portfolioData.skills.backend} color="blue" />
          <SkillCategory icon={<Cpu className="text-purple-400" />} title="AI / ML" skills={portfolioData.skills.ai} color="purple" />
          <SkillCategory icon={<Wrench className="text-emerald-400" />} title="Tools" skills={portfolioData.skills.tools} color="emerald" />
        </div>
      </section>

      {/* --- Footer / Connect --- */}
      <footer id="connect" className="py-16 px-6 text-center border-t border-slate-800 bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-950 to-slate-950"></div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-white mb-6"
          >
            Let's Build Something Amazing
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 mb-8 text-lg"
          >
            Interested in collaborating or have a project in mind? Let's connect and discuss how we can bring your ideas to life.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex justify-center gap-6 mb-8 flex-wrap"
          >
            <SocialLink href={portfolioData.socials.github} icon={<Github size={24} />} label="GitHub" />
            <SocialLink href={portfolioData.socials.linkedin} icon={<Linkedin size={24} />} label="LinkedIn" />
            <SocialLink href={portfolioData.socials.twitter} icon={<Twitter size={24} />} label="Twitter" />
            <SocialLink href={portfolioData.socials.email} icon={<Mail size={24} />} label="Email" />
            <SocialLink href={portfolioData.socials.leetcode} icon={<Code2 size={24} />} label="LeetCode" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="pt-8 border-t border-slate-800"
          >
            <p className="text-slate-600 text-sm">
              © {new Date().getFullYear()} Ujwal Venkatesh. Crafted with passion using Next.js & Tailwind CSS.
            </p>
          </motion.div>
        </div>
      </footer>
    </main>
  );
}

// Enhanced Skill Category Component with Real Icons
const SkillCategory = ({ icon, title, skills, color = "cyan" }: { 
  icon: React.ReactNode, 
  title: string, 
  skills: { name: string; icon: string }[], 
  color?: string 
}) => {
  const colorClasses = {
    cyan: "from-cyan-500 to-blue-500",
    blue: "from-blue-500 to-indigo-500",
    purple: "from-purple-500 to-pink-500",
    emerald: "from-emerald-500 to-cyan-500"
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className="p-6 bg-slate-950/50 border border-slate-800 rounded-xl hover:border-slate-700 transition-all duration-300 group backdrop-blur-sm"
    >
      <div className={`flex items-center gap-3 mb-6 bg-gradient-to-r ${colorClasses[color]} bg-clip-text text-transparent`}>
        {icon}
        <h3 className="font-bold text-lg">{title}</h3>
      </div>
      <ul className="space-y-4">
        {skills.map((skill, i) => (
          <motion.li 
            key={i} 
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center gap-4 group-hover:translate-x-1 transition-transform duration-300"
          >
            <div className="w-8 h-8 flex items-center justify-center bg-slate-800 rounded-lg group-hover:bg-slate-700 transition-colors">
              <img 
                src={skill.icon} 
                alt={skill.name}
                className="w-5 h-5 object-contain filter brightness-0 invert opacity-80 group-hover:opacity-100 transition-opacity"
              />
            </div>
            <span className="text-slate-400 text-sm group-hover:text-slate-300 transition-colors">
              {skill.name}
            </span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
};

// Enhanced Social Link Component
const SocialLink = ({ href, icon, label }: { href: string, icon: React.ReactNode, label: string }) => (
  <motion.a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer"
    className="p-4 bg-slate-900 rounded-xl text-slate-400 hover:text-cyan-400 hover:bg-slate-800 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-cyan-500/10 border border-slate-800 hover:border-cyan-500/30"
    title={label}
    whileHover={{ y: -2 }}
    whileTap={{ scale: 0.95 }}
  >
    {icon}
  </motion.a>
);