import React from 'react'
import { Github, Linkedin, Mail, ExternalLink, Code, Palette, Database, Smartphone, Globe, Server } from 'lucide-react'

function App() {
  const skills = [
    { name: 'React', icon: Code, level: 90 },
    { name: 'UI/UX Design', icon: Palette, level: 85 },
    { name: 'Node.js', icon: Server, level: 80 },
    { name: 'Database', icon: Database, level: 75 },
    { name: 'Mobile Dev', icon: Smartphone, level: 70 },
    { name: 'Web Dev', icon: Globe, level: 95 },
  ]

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with payment integration and inventory management.',
      tech: ['React', 'Node.js', 'MongoDB'],
      link: '#'
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management tool with real-time updates and team features.',
      tech: ['React', 'Firebase', 'Tailwind'],
      link: '#'
    },
    {
      title: 'Portfolio Website',
      description: 'Modern and responsive portfolio template with smooth animations.',
      tech: ['React', 'Vite', 'Tailwind'],
      link: '#'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-purple-500/20">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-2xl font-bold text-white">Portfolio</span>
          <div className="flex gap-6">
            <a href="#about" className="text-gray-300 hover:text-white transition">About</a>
            <a href="#skills" className="text-gray-300 hover:text-white transition">Skills</a>
            <a href="#projects" className="text-gray-300 hover:text-white transition">Projects</a>
            <a href="#contact" className="text-gray-300 hover:text-white transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="text-center">
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6">
            안녕하세요!
          </h1>
          <p className="text-xl md:text-2xl text-purple-300 mb-8">
            프론트엔드 개발자 & UI/UX 디자이너
          </p>
          <p className="text-gray-400 max-w-2xl mx-auto mb-12">
            사용자 경험을 최우선으로 생각하는 개발자입니다. 
            현대적이고 직관적인 웹 애플리케이션을 만드는 것을 좋아합니다.
          </p>
          <div className="flex gap-4 justify-center">
            <a href="#contact" className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-full font-semibold transition transform hover:scale-105">
              연락하기
            </a>
            <a href="#projects" className="border border-purple-500 text-purple-300 hover:bg-purple-500/20 px-8 py-3 rounded-full font-semibold transition">
              프로젝트 보기
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-8 text-center">About Me</h2>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20">
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              저는 웹 개발과 UI/UX 디자인에 열정을 가진 개발자입니다. 
              최신 기술을 활용하여 사용자 친화적이고 성능이 뛰어난 웹 애플리케이션을 개발합니다.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              지속적인 학습과 성장을 중요하게 생각하며, 새로운 기술과 도구를 탐구하는 것을 즐깁니다.
              팀 프로젝트에서 협업하며, 코드 품질과 사용자 경험을 동시에 고려하는 개발을 지향합니다.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Skills</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 hover:border-purple-500/50 transition">
                <skill.icon className="w-10 h-10 text-purple-400 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-3">{skill.name}</h3>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                <p className="text-gray-400 text-sm mt-2">{skill.level}%</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-purple-500/20 hover:border-purple-500/50 transition transform hover:scale-105">
                <div className="h-48 bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                  <Code className="w-16 h-16 text-white/80" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
                  <p className="text-gray-400 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a href={project.link} className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition">
                    자세히 보기 <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-8">Contact</h2>
          <p className="text-gray-300 text-lg mb-12">
            프로젝트 협업이나 질문이 있으시면 언제든지 연락해주세요!
          </p>
          <div className="flex justify-center gap-6">
            <a href="mailto:example@email.com" className="bg-slate-800/50 backdrop-blur-sm p-4 rounded-full border border-purple-500/20 hover:border-purple-500/50 transition">
              <Mail className="w-6 h-6 text-purple-400" />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="bg-slate-800/50 backdrop-blur-sm p-4 rounded-full border border-purple-500/20 hover:border-purple-500/50 transition">
              <Github className="w-6 h-6 text-purple-400" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="bg-slate-800/50 backdrop-blur-sm p-4 rounded-full border border-purple-500/20 hover:border-purple-500/50 transition">
              <Linkedin className="w-6 h-6 text-purple-400" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center border-t border-purple-500/20">
        <p className="text-gray-500">© 2024 Portfolio. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
