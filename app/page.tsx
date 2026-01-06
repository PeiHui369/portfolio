"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Github, Linkedin, Mail, MapPin, ExternalLink, Code2, 
  Leaf, BarChart3, Globe, ArrowRight, Users, Briefcase, Calendar, 
  ChevronRight, Trophy, Star, Award
} from 'lucide-react';

// --- COMPONENTS ---

// 1. Hero Section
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
            Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-500">Impactful Tech</span> <br />
            & Sustainable Solutions.
          </h1>
          <p className="text-slate-600 text-xl max-w-2xl mb-8 leading-relaxed">
            I am <strong>Lee Pei Hui</strong>, a final-year student (CGPA 3.91) combining software engineering with global leadership and environmental advocacy.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <a href="#experience" className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full shadow-lg shadow-blue-600/20 transition-all">
              View Experience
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

// 2. Professional Experience (iFAST)
const ProfessionalExperience = () => {
  return (
    <section id="experience" className="py-24 bg-white px-6 md:px-20">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <span className="text-blue-600 font-semibold tracking-wide uppercase text-sm">Professional Career</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 flex items-center gap-3">
            <Briefcase className="text-blue-600" /> Work Experience
          </h2>
        </div>

        <div className="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-sm hover:shadow-lg transition-all">
          <div className="flex flex-col md:flex-row justify-between items-start mb-6">
            <div>
              <h3 className="text-2xl font-bold text-slate-900">iFAST Global Hub.AI</h3>
              <p className="text-blue-600 font-medium text-lg">Project Analyst Intern (IT Partnership)</p>
            </div>
            <div className="mt-2 md:mt-0 flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-slate-200 text-sm font-semibold text-slate-600">
              <Calendar size={14} /> July 2024 - March 2025
            </div>
          </div>
          
          <p className="text-slate-600 mb-8 leading-relaxed text-lg">
            Managed end-to-end project lifecycles for a global digital banking platform. Bridged the technical gap between developers and business stakeholders to deliver high-impact financial tech solutions.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-100">
              <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                <Globe size={16} className="text-blue-500"/> UK iFAST Global Bank Migration
              </h4>
              <p className="text-slate-500 text-sm">
                Streamlined Fixed Term Deposit data migration by developing an Excel-based automation tool. Ensured 100% data validation accuracy across redundant fields.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-100">
              <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                <Code2 size={16} className="text-blue-500"/> Deposit UI Revamp 3.0
              </h4>
              <p className="text-slate-500 text-sm">
                Prototyped initial UI proposals using Figma to streamline communication between IT and Business Units.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// 3. Featured Technical Project
const TechnicalProject = () => {
  return (
    <section className="py-24 bg-slate-900 text-white px-6 md:px-20 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/10 blur-3xl rounded-full pointer-events-none"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1">
            <span className="text-blue-400 font-bold tracking-wide uppercase text-sm mb-2 block">Featured Technical Project</span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              Anti-Fraud Attendance Management System
            </h2>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
              Developed a full-stack system to eliminate proxy attendance in universities. Leveraged multi-factor authentication including facial recognition and real-time liveness detection.
            </p>
            
            <div className="flex flex-wrap gap-3 mb-8">
              {["Flutter", "Google ML Kit", "Supabase", "Python", "Computer Vision"].map((tag, i) => (
                <span key={i} className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-full text-sm text-blue-200">
                  {tag}
                </span>
              ))}
            </div>

            <Link href="/projects/anti-fraud" className="inline-flex items-center gap-2 text-white font-bold border-b-2 border-blue-500 pb-1 hover:text-blue-400 transition-colors">
              View Project Details <ArrowRight size={16} />
            </Link>
          </div>

          <div className="flex-1 bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-2xl">
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="bg-blue-600 p-2 rounded-lg shrink-0"><Code2 size={20}/></div>
                <div>
                  <h4 className="font-bold text-lg">Privacy-First Architecture</h4>
                  <p className="text-slate-400 text-sm">Converts facial images to encrypted embeddings, storing only encodings instead of raw photos.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="bg-green-600 p-2 rounded-lg shrink-0"><Leaf size={20}/></div>
                <div>
                  <h4 className="font-bold text-lg">Hardware-Free Solution</h4>
                  <p className="text-slate-400 text-sm">Cost-effective solution designed for both physical and online classes without expensive biometric scanners.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// 4. International Experience (3 Items)
const InternationalExperience = () => {
  const experiences = [
    {
      country: "Singapore",
      program: "NUS Young Fellowship Programme",
      org: "National University of Singapore",
      desc: "Selected as 1 of 100 global participants. Engaged in intensive research on Generative AI and Data-Centric AI.",
      year: "2025",
      color: "bg-blue-100 text-blue-800"
    },
    {
      country: "Australia",
      program: "Blue Marble Study Tour",
      org: "Deakin University",
      desc: "Engaged in cross-cultural academic exchange focused on sustainability and global innovation practices.",
      year: "2024",
      color: "bg-indigo-100 text-indigo-800"
    },
    {
      country: "Indonesia",
      program: "SEGTA (Green Tech Applications)",
      org: "Universitas Airlangga",
      desc: "Conducted field research at Mount Bromo on solar power and EV tech. Analyzed environmental data using AirFeel technology.",
      year: "2023 & 2024",
      color: "bg-green-100 text-green-800"
    }
  ];

  return (
    <section className="py-24 bg-white px-6 md:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <span className="text-blue-600 font-semibold tracking-wide uppercase text-sm">Global Exposure</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 flex items-center gap-3">
            <Globe className="text-blue-600" /> International Experience
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {experiences.map((exp, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="p-8 rounded-2xl border border-slate-100 shadow-lg bg-white flex flex-col h-full"
            >
              <div className={`w-fit px-3 py-1 rounded-full text-xs font-bold uppercase mb-6 ${exp.color}`}>
                {exp.country}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{exp.program}</h3>
              <p className="text-slate-500 font-medium text-sm mb-4">{exp.org} • {exp.year}</p>
              <p className="text-slate-600 leading-relaxed text-sm flex-grow">
                {exp.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 5. Awards & Achievements
const Achievements = () => {
  const awards = [
    {
      title: "Champion - Test Design Competition",
      org: "Malaysia Software Testing Board (MSTB)",
      year: "2025",
      desc: "Demonstrated excellence in software testing methodologies."
    },
    {
      title: "YSEALI Seeds for the Future Grant",
      org: "U.S. Mission to ASEAN",
      year: "2025",
      desc: "Received prestigious grant to develop algae-based bioplastics (Algalution project)."
    },
    {
      title: "WWF Eco Champion Award",
      org: "World Wide Fund for Nature",
      year: "2024",
      desc: "Recognized for outstanding advocacy in sustainable development."
    }
  ];

  return (
    <section className="py-20 bg-blue-50 px-6 md:px-20">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-12 flex justify-center items-center gap-3">
          <Trophy className="text-yellow-500" /> Honors & Awards
        </h2>
        <div className="space-y-4">
          {awards.map((award, i) => (
            <div key={i} className="flex items-center p-6 bg-white rounded-xl shadow-sm border border-slate-100 hover:border-blue-300 transition-colors">
              <div className="bg-yellow-100 p-3 rounded-full mr-6 shrink-0">
                <Award className="text-yellow-600" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">{award.title}</h3>
                <p className="text-blue-600 font-medium text-sm">{award.org}</p>
                <p className="text-slate-500 text-sm mt-1">{award.desc}</p>
              </div>
              <div className="ml-auto text-slate-400 font-bold text-xl hidden md:block">
                {award.year}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 6. Leadership Section
const Leadership = () => {
  const roles = [
    {
      role: "Project Coordinator",
      org: "YSEALI Algalution",
      desc: "Spearheaded a sustainable development project for algae-based bioplastics."
    },
    {
      role: "Creative & Design Team Lead",
      org: "Google Developer Groups on Campus UM",
      desc: "Led a design team to strategize branding materials and elevate user engagement."
    },
    {
      role: "Vice Treasurer",
      org: "Universiti Malaya Startup Community",
      desc: "Managed financial planning and resources for startup initiatives."
    },
    {
      role: "Head of Multimedia",
      org: "UM Hackathon",
      desc: "Directed publicity strategies and content creation for university-wide hackathons."
    }
  ];

  return (
    <section className="py-24 bg-white px-6 md:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <span className="text-blue-600 font-semibold tracking-wide uppercase text-sm">Leadership</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 flex items-center gap-3">
            <Users className="text-blue-600" /> Community & Leadership
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {roles.map((role, i) => (
            <div key={i} className="p-6 bg-slate-50 rounded-xl border-l-4 border-blue-500 shadow-sm hover:shadow-md transition-all">
              <h3 className="text-xl font-bold text-slate-900">{role.role}</h3>
              <p className="text-blue-600 font-medium mb-3">{role.org}</p>
              <p className="text-slate-600 text-sm">{role.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 7. Footer
const Footer = () => (
  <footer className="py-12 bg-slate-900 text-center text-slate-400 border-t border-slate-800">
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
      <ProfessionalExperience />
      <TechnicalProject />
      <InternationalExperience />
      <Achievements />
      <Leadership />
      <Footer />
    </main>
  );
}