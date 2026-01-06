"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, ExternalLink, Code2, Leaf, BarChart3, Database } from 'lucide-react';
import Image from 'next/image';
// --- Components ---

// 1. Hero Section
// 1. Hero Section (Updated with Photo)
const Hero = () => {
  return (
    <section className="min-h-screen flex items-center px-6 md:px-20 bg-gradient-to-br from-blue-50 via-white to-blue-100/30 text-slate-900 pt-20 md:pt-0">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full max-w-7xl mx-auto">
        
        {/* Left Column: Text */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-700 font-medium text-sm mb-6 tracking-wide uppercase">
            Software Engineering Student @ Universiti Malaya
          </span>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-slate-900">
            Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-500">Sustainable Solutions</span> <br />
            Through Code & AI.
          </h1>
          <p className="text-slate-600 text-xl max-w-2xl mb-8 leading-relaxed">
            I am <strong>Lee Pei Hui</strong>, a final-year student (CGPA 3.91) bridging the gap between complex algorithms and environmental impact.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full shadow-lg shadow-blue-600/20 transition-all">
              View My Work
            </a>
            <a href="mailto:leepeihui.lph@gmail.com" className="px-8 py-3 bg-white border border-slate-200 hover:border-blue-400 text-slate-700 rounded-full transition-all flex items-center gap-2 shadow-sm hover:shadow-md">
              <Mail size={18} /> Contact Me
            </a>
          </div>

          <div className="flex gap-6 mt-12 text-slate-400">
            <a href="https://www.linkedin.com/in/lee-pei-hui/" target="_blank" className="hover:text-blue-600 transition-colors"><Linkedin /></a>
            <a href="#" className="hover:text-blue-600 transition-colors"><Github /></a> 
          </div>
        </motion.div>

        {/* Right Column: Photo */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center md:justify-end"
        >
          {/* Decorative Circle Behind */}
          <div className="absolute top-0 right-10 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-30 -z-10"></div>
          
          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full border-4 border-white shadow-2xl overflow-hidden">
            <Image 
              src="/profile.png" 
              alt="Lee Pei Hui" 
              fill
              className="object-cover"
              priority
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

// 2. Stats / About Section
const Stats = () => {
  const stats = [
    { label: "CGPA (First Class)", value: "3.91", icon: <Code2 /> },
    { label: "Fellowship Selection", value: "Top 10%", desc: "NUS Young Fellowship", icon: <BarChart3 /> },
    { label: "Eco Champion", value: "2024", desc: "WWF Awards", icon: <Leaf /> },
  ];

  return (
    <section className="py-20 bg-white px-6 md:px-20 border-t border-slate-100">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((stat, index) => (
          <motion.div 
            key={index}
            whileHover={{ y: -5 }}
            className="p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-lg hover:border-blue-200 transition-all"
          >
            <div className="text-blue-600 mb-4">{stat.icon}</div>
            <h3 className="text-4xl font-bold mb-2 text-slate-900">{stat.value}</h3>
            <p className="text-lg font-semibold text-slate-700">{stat.label}</p>
            {stat.desc && <p className="text-slate-500 text-sm mt-1">{stat.desc}</p>}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

// 3. Project Card Component
const ProjectCard = ({ title, role, desc, tags, impact }: any) => (
  <div className="group relative bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300">
    <div className="p-8">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{title}</h3>
          <p className="text-blue-500 text-sm font-medium mt-1">{role}</p>
        </div>
        <ExternalLink className="text-slate-400 group-hover:text-blue-600 transition-colors" size={20} />
      </div>
      <p className="text-slate-600 mb-6 leading-relaxed">
        {desc}
      </p>
      
      {impact && (
        <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
          <p className="text-blue-800 text-sm"><strong>Impact:</strong> {impact}</p>
        </div>
      )}

      <div className="flex flex-wrap gap-2 mt-auto">
        {tags.map((tag: string, i: number) => (
          <span key={i} className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-full border border-slate-200">
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
);

// 4. Projects Section
const Projects = () => {
  const projects = [
    {
      title: "Anti-Fraud Attendance System",
      role: "Full-Stack Developer",
      desc: "Developed a secure attendance system leveraging facial recognition and liveness detection to eliminate proxy attendance. Implemented privacy-first architecture by storing encrypted face embeddings instead of raw images.",
      impact: "Solved academic dishonesty issues with secure, hardware-free biometric authentication.",
      tags: ["Flutter", "Supabase", "Google ML Kit", "Python", "PostgreSQL"]
    },
    {
      title: "US-China Trade Impact Dashboard",
      role: "Data Scientist",
      desc: "Designed an interactive dashboard using Dash & Plotly to visualize trade trends. Integrated LSTM & ARIMA machine learning models to forecast future trade flows and analyzed public sentiment using NLP.",
      impact: "Provided data-driven insights into the economic impact of tariffs on global trade.",
      tags: ["Python", "Dash", "Plotly", "Machine Learning", "NLP"]
    },
    {
      title: "SmartGrow IoT System",
      role: "IoT Engineer",
      desc: "Engineered a modular smart planting system using microservices and MQTT for real-time sensor communication. Led a 16-person team using Agile methodologies.",
      impact: "Achieved 90% task completion rate and successfully deployed real-time monitoring.",
      tags: ["IoT", "MQTT", "Microservices", "Agile Scrum"]
    }
  ];

  return (
    <section id="projects" className="py-24 bg-slate-50 px-6 md:px-20">
      <div className="mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Featured Projects</h2>
        <p className="text-slate-600 max-w-2xl">
          A selection of technical projects focusing on security, data analytics, and IoT.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((p, i) => <ProjectCard key={i} {...p} />)}
      </div>
    </section>
  );
};

// 5. Impact & Sustainability Section
const Impact = () => {
  return (
    <section className="py-24 bg-white px-6 md:px-20 relative overflow-hidden">
      {/* Subtle decorative blob */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-50 to-transparent pointer-events-none" />
      
      <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12 flex items-center gap-3">
        <Leaf className="text-blue-600" /> Sustainability & Leadership
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Card 1 */}
        <div className="space-y-8">
          <div className="pl-6 border-l-4 border-blue-600">
            <h3 className="text-2xl font-bold text-slate-900">YSEALI Algalution Project</h3>
            <p className="text-blue-600 font-medium mb-2">Project Coordinator</p>
            <p className="text-slate-600 leading-relaxed">
              Spearheaded a U.S. government-backed initiative to develop algae-based bioplastics. Coordinated R&D with academic institutions to combat plastic waste in Southeast Asia.
            </p>
          </div>
          <div className="pl-6 border-l-4 border-sky-400">
            <h3 className="text-2xl font-bold text-slate-900">WWF Eco Champion 2024</h3>
            <p className="text-sky-500 font-medium mb-2">Award Recipient</p>
            <p className="text-slate-600 leading-relaxed">
              Recognized for advocacy in sustainable development and organizing workshops on green technology applications.
            </p>
          </div>
        </div>

        {/* Card 2: International */}
        <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-6">International Exposure</h3>
          <ul className="space-y-4">
            <li className="flex gap-4">
              <div className="w-2 h-2 mt-2 rounded-full bg-blue-600 flex-shrink-0" />
              <div>
                <strong className="text-slate-900 block">NUS Young Fellowship (Singapore)</strong>
                <span className="text-slate-500 text-sm">Selected as 1 of 2 students from UM (Top 100 global). Focused on AI & PhD Research.</span>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="w-2 h-2 mt-2 rounded-full bg-blue-600 flex-shrink-0" />
              <div>
                <strong className="text-slate-900 block">SEGTA (Indonesia)</strong>
                <span className="text-slate-500 text-sm">Field research on Solar Power & EV tech at Mount Bromo.</span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

// 6. Footer
const Footer = () => (
  <footer className="py-12 bg-white text-center text-slate-400 border-t border-slate-100">
    <p>© {new Date().getFullYear()} Lee Pei Hui. Built with Next.js & Tailwind.</p>
    <div className="flex justify-center gap-4 mt-4">
      <span className="flex items-center gap-1 text-xs"><MapPin size={12}/> Based in Kuala Lumpur</span>
    </div>
  </footer>
);

export default function Home() {
  return (
    <main className="bg-white min-h-screen selection:bg-blue-100 selection:text-blue-900">
      <Hero />
      <Stats />
      <Projects />
      <Impact />
      <Footer />
    </main>
  );
}