import React from 'react';
import './App.css';
import { Github, Linkedin, Mail, Code, Briefcase, GraduationCap, Award } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header Section with photo*/}
      <header className="bg-white border-b py-20 px-6 text-center">
        <h1 className="text-5xl font-extrabold text-blue-700">Iman Ayaz <img src="unnamed(1).png" alt="" className="w-24 h-24 rounded-full mx-auto mt-4" /> </h1>
        <p className="text-xl text-slate-600 mt-4">Software Engineer | Frontend Developer | Project Manager </p>
        <div className="flex justify-center gap-6 mt-8">
          <a href="https://github.com/ImanAyaz10" className="hover:text-blue-600 transition"><Github size={28}/> </a>
          <a href="https://linkedin.com/in/iman-ayaz-853b3a279" className="hover:text-blue-600 transition"><Linkedin size={28}/></a>
        </div>
      </header>

      <main className="max-w-4xl mx-auto py-16 px-6 space-y-20">
        {/* About Section */}
        <section>
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-2"><Code className="text-blue-600"/> About Me</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            "Aspiring Frontend Developer, Software QA Enthusiast & professional Project Manager. 
            Learning & Building Scalable, User-Friendly Apps with an Agile Mindset" 
          </p>
        </section>

        {/* Experience Section */}
        <section>
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-2"><Briefcase className="text-blue-600"/> Experience</h2>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-2xl font-bold">Frontend Developer Intern </h3>
            <p className="text-blue-600 font-semibold mb-4 text-lg">Dr.coder | July 2025 - Present </p>
            <p className="text-slate-600 leading-relaxed">
              Focusing on React, JavaScript, Next.js, and GitHub. 
              Applying project management principles to build modern, responsive user interfaces.
            </p>
          </div>
        </section>

        {/* Projects Section */}
        <section>
          <h2 className="text-3xl font-bold mb-8">Featured Projects</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 hover:shadow-md transition">
              <h3 className="text-xl font-bold mb-2">MERN Legal Platform (FYP) </h3>
              <p className="text-slate-600 text-sm mb-4">
                A scalable solution connecting Pakistani clients with lawyers, offering secure video consultations and AI-powered guidance[cite: 27, 28].
              </p>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded">MERN Stack [cite: 28]</span>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 hover:shadow-md transition">
              <h3 className="text-xl font-bold mb-2">E-Commerce Frontend </h3>
              <p className="text-slate-600 text-sm mb-4">
                Responsive web app featuring product listings and add-to-cart functionality using modern UI/UX principles.
              </p>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded">JS / HTML / CSS </span>
            </div>
          </div>
        </section>

        {/* Education & Certs */}
        <div className="grid md:grid-cols-2 gap-12">
          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2"><GraduationCap className="text-blue-600"/> Education</h2>
            <div className="bg-white p-6 rounded-xl border border-slate-200">
              <h4 className="font-bold text-lg">BS Software Engineering </h4>
              <p className="text-slate-600">Lahore College for Women University </p>
              <p className="text-blue-600 font-medium text-sm mt-2">Expected Graduation: July 2026 </p>
            </div>
          </section>
          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2"><Award className="text-blue-600"/> Certifications</h2>
            <ul className="space-y-4">
              <li className="bg-blue-50 p-4 rounded-lg text-sm border border-blue-100">
                <strong>Google Project Management</strong> (2025) 
              </li>
              <li className="bg-blue-50 p-4 rounded-lg text-sm border border-blue-100">
                <strong>Google Agile Essentials</strong> (2025) 
              </li>
              <li className="bg-blue-50 p-4 rounded-lg text-sm border border-blue-100">
                <strong>MERN Stack Web Development</strong> (2024) 
              </li>
            </ul>
          </section>
        </div>
      </main>

      <footer className="text-center py-12 border-t text-slate-500 text-sm bg-white">
        © 2026 Iman Ayaz | imanayaz2003@gmail.com 
      </footer>
    </div>
  );
}