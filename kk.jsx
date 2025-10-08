import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GitHub, Linkedin, Mail, Phone } from 'lucide-react';

// Single-file React component portfolio for Thanmayi Kondreddy
// Tailwind CSS assumed. Drop this file into a React app (create-react-app / Vite) with Tailwind + Framer Motion installed.

export default function Portfolio() {
  const [query, setQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const projects = [
    {
      id: 1,
      title: 'Spotify Frontpage Clone',
      desc: 'A pixel-perfect responsive front page built with HTML5, CSS3 and Bootstrap. Focus on accessibility and responsive layouts.',
      tags: ['HTML', 'CSS', 'Bootstrap'],
      url: 'https://thanmayi01.github.io/SPOTIFY-FRONTPAGE-CLONE1/',
    },
    {
      id: 2,
      title: 'Stock Trading Website',
      desc: 'Fullstack app: React + Redux frontend, Node.js/Express backend, PostgreSQL/MongoDB for persistence. Authentication, portfolio tracking and buy/sell flows.',
      tags: ['React', 'Node.js', 'Postgres', 'MongoDB'],
      url: '#',
    },
    {
      id: 3,
      title: 'Online Meeting Website',
      desc: 'Real-time video conferencing using WebRTC, Socket.io with TURN/STUN integration and room management.',
      tags: ['React', 'WebRTC', 'Socket.io'],
      url: '#',
    },
  ];

  const skills = [
    'Java',
    'Python',
    'JavaScript',
    'SQL',
    'React',
    'Node.js',
    'MongoDB',
    'Express',
    'Salesforce LWC',
    'GIT',
  ];

  const contact = {
    name: 'Thanmayi Kondreddy',
    email: 'thanmayikondreddy@gmail.com',
    phone: '+91 76748 26311',
    linkedin: 'https://www.linkedin.com/in/thanmayi-kondreddy-24777124b',
    github: 'https://github.com/thanmayi01',
    location: 'Tirupati, India',
  };

  const filtered = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.desc.toLowerCase().includes(query.toLowerCase()) ||
      p.tags.join(' ').toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header / Hero */}
        <header className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-pink-500 rounded-2xl shadow-lg flex items-center justify-center text-white text-xl font-bold">
              TK
            </div>
            <div>
              <h1 className="text-3xl font-extrabold">Thanmayi Kondreddy</h1>
              <p className="text-sm text-gray-600">B.Sc Computer Science • Frontend & Fullstack Developer</p>
              <div className="flex items-center gap-3 mt-2 text-xs text-gray-600">
                <span>CGPA 9.54 • Mohan Babu University (2022-2026)</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a href={contact.github} target="_blank" rel="noreferrer" className="text-gray-700 hover:text-gray-900 p-2 rounded-lg shadow-sm bg-white">
              <GitHub size={18} />
            </a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer" className="text-blue-600 hover:text-blue-800 p-2 rounded-lg shadow-sm bg-white">
              <Linkedin size={18} />
            </a>
            <a href={`mailto:${contact.email}`} className="text-green-600 p-2 rounded-lg shadow-sm bg-white">
              <Mail size={18} />
            </a>
            <a href={`tel:${contact.phone}`} className="text-gray-700 p-2 rounded-lg shadow-sm bg-white">
              <Phone size={18} />
            </a>
            <a href="#contact" className="ml-2 inline-block bg-indigo-600 text-white px-4 py-2 rounded-2xl shadow hover:scale-[1.02] transition">
              Contact Me
            </a>
          </div>
        </header>

        {/* Quick Stats and About */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mt-8 grid md:grid-cols-3 gap-6"
        >
          <div className="p-5 rounded-2xl bg-white shadow">
            <h3 className="font-semibold">About</h3>
            <p className="mt-2 text-sm text-gray-600">
              I'm a passionate Computer Science student (Mohan Babu University) building interactive web applications. Interned at Accenture (May–July 2025). I enjoy building real-time apps, open-source contributions and problem-solving.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white shadow flex flex-col gap-3">
            <h3 className="font-semibold">Skills</h3>
            <div className="flex flex-wrap gap-2 mt-2">
              {skills.map((s) => (
                <span key={s} className="text-xs px-3 py-1 rounded-full bg-gray-100">{s}</span>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white shadow">
            <h3 className="font-semibold">Achievements</h3>
            <ul className="mt-2 text-sm text-gray-600 list-disc list-inside">
              <li>Silver Badge on Hackerrank - Problem Solving</li>
              <li>Top 60 team in Nation with Namo hackathon (selected among 50,000 teams)</li>
              <li>Active Open Source contributor & Google DSC member</li>
            </ul>
          </div>
        </motion.section>

        {/* Projects */}
        <section className="mt-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Projects</h2>
            <div className="flex items-center gap-2">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects or tags..."
                className="px-3 py-2 rounded-xl border bg-white text-sm shadow-sm"
              />
            </div>
          </div>

          <div className="mt-4 grid md:grid-cols-3 gap-4">
            {filtered.map((p) => (
              <motion.article
                key={p.id}
                whileHover={{ scale: 1.02 }}
                className="p-4 rounded-2xl bg-white shadow cursor-pointer"
                onClick={() => setSelectedProject(p)}
              >
                <h3 className="font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{p.desc}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="text-xs px-2 py-1 bg-gray-100 rounded-full">{t}</span>
                  ))}
                </div>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="mt-4 inline-block text-sm text-indigo-600 underline"
                >
                  View Project
                </a>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Selected Project Modal */}
        {selectedProject && (
          <div className="fixed inset-0 bg-black/40 z-40 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="max-w-2xl w-full bg-white rounded-2xl p-6 shadow-lg"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold">{selectedProject.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{selectedProject.desc}</p>
                </div>
                <button onClick={() => setSelectedProject(null)} className="text-gray-500">✕</button>
              </div>

              <div className="mt-4">
                <p className="text-sm text-gray-700">Tech & highlights</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedProject.tags.map((t) => (
                    <span key={t} className="text-xs px-2 py-1 bg-gray-100 rounded-full">{t}</span>
                  ))}
                </div>

                <div className="mt-4 flex gap-3">
                  <a href={selectedProject.url} target="_blank" rel="noreferrer" className="px-4 py-2 bg-indigo-600 text-white rounded-2xl">Open Demo</a>
                  <a href={contact.github} target="_blank" rel="noreferrer" className="px-4 py-2 border rounded-2xl">Source</a>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* Experience & Education */}
        <section className="mt-8 grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-white shadow">
            <h3 className="font-semibold">Work Experience</h3>
            <div className="mt-4">
              <h4 className="font-medium">Accenture — Project Intern</h4>
              <p className="text-sm text-gray-600">May 2025 - July 2025 • Bangalore (On-site)</p>
              <ul className="mt-2 text-sm text-gray-600 list-disc list-inside">
                <li>Worked on frontend modules and integrations, contributed to feature delivery and bug fixes.</li>
                <li>Collaborated with cross-functional teams to deliver client-focused solutions.</li>
              </ul>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white shadow">
            <h3 className="font-semibold">Education</h3>
            <div className="mt-4">
              <h4 className="font-medium">Mohan Babu University — B.Sc Computer Science</h4>
              <p className="text-sm text-gray-600">2022 - 2026 • CGPA: 9.54</p>

              <h4 className="mt-4 font-medium">Narayana Institutes — MPC (Math, Physics, Chemistry)</h4>
              <p className="text-sm text-gray-600">2020 - 2022 • Percentage: 96</p>

              <h4 className="mt-4 font-medium">Montessori Indus School — SSC</h4>
              <p className="text-sm text-gray-600">2019 - 2020 • Percentage: 97</p>
            </div>
          </div>
        </section>

        {/* Contact / Footer */}
        <section id="contact" className="mt-8 p-6 rounded-2xl bg-white shadow">
          <h3 className="font-semibold">Get in touch</h3>
          <div className="mt-4 grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-600">Whether it's a collaboration, internship opportunity, or to chat about tech — I'd love to hear from you.</p>

              <div className="mt-4 text-sm text-gray-700 space-y-2">
                <div className="flex items-center gap-2"><Phone size={16} /> <span>{contact.phone}</span></div>
                <div className="flex items-center gap-2"><Mail size={16} /> <a href={`mailto:${contact.email}`} className="underline">{contact.email}</a></div>
                <div className="flex items-center gap-2"><Linkedin size={16} /> <a href={contact.linkedin} target="_blank" rel="noreferrer" className="underline">LinkedIn</a></div>
                <div className="flex items-center gap-2"><GitHub size={16} /> <a href={contact.github} target="_blank" rel="noreferrer" className="underline">GitHub</a></div>
              </div>

              <div className="mt-6">
                <a href="#" className="px-4 py-2 bg-indigo-600 text-white rounded-2xl">Download Resume</a>
              </div>
            </div>

            <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); window.location.href = `mailto:${contact.email}?subject=Contact%20from%20Portfolio&body=Hi%20Thanmayi%2C%0A%0AI%20found%20your%20portfolio%20and%20would%20like%20to%20connect.`; }}>
              <input required name="name" placeholder="Your name" className="w-full px-3 py-2 rounded-xl border" />
              <input required name="email" placeholder="Your email" className="w-full px-3 py-2 rounded-xl border" />
              <textarea required name="message" placeholder="Message" rows={5} className="w-full px-3 py-2 rounded-xl border" />
              <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-2xl">Send Message</button>
            </form>
          </div>
        </section>

        <footer className="mt-8 text-center text-sm text-gray-500">
          Crafted with ❤️ • Personalized portfolio for Thanmayi Kondreddy
        </footer>
      </div>
    </div>
  );
}
