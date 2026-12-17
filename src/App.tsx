import { useEffect } from 'react'
import profileImage from './assets/portfilo.png'

const projects = [
  {
    number: '01',
    title: 'PizzaHub',
    category: 'Full stack commerce',
    description: 'A complete pizza ordering and operations platform built for customers and administrators.',
    highlights: ['Role based authentication', 'Cart and checkout', 'Live order tracking', 'Inventory management'],
    stack: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Razorpay'],
    github: 'https://github.com/teja-kumar-tatisetti/Pizza_WorkFlow_MERN',
  },
  {
    number: '02',
    title: 'MERN Blog',
    category: 'Publishing platform',
    description: 'A full stack publishing experience with a separate frontend and backend for content workflows.',
    highlights: ['Blog publishing', 'REST API architecture', 'Responsive interface', 'Cloud deployment'],
    stack: ['React', 'Express', 'MongoDB', 'Node.js'],
    github: 'https://github.com/teja-kumar-tatisetti/mern-blog',
    live: 'https://mern-blog-one-pied.vercel.app',
  },
  {
    number: '03',
    title: 'Engineering Calculations',
    category: 'Python toolkit',
    description: 'A collection of reusable Python tools for structured engineering calculations and problem solving.',
    highlights: ['Structured calculations', 'Reusable Python logic', 'Clear inputs and outputs'],
    stack: ['Python'],
    github: 'https://github.com/teja-kumar-tatisetti/Engineering_Calculations',
  },
]

const skills = [
  ['Languages', 'Java, Python, JavaScript, TypeScript, SQL, PHP'],
  ['Frontend', 'React, HTML, CSS, Tailwind CSS, Vite'],
  ['Backend', 'Node.js, Express, REST APIs, JWT'],
  ['Data', 'MongoDB, MySQL'],
  ['Tools', 'Git, GitHub, Electron, Supabase, Docker basics'],
]

const experience = [
  {
    role: 'Full Stack Development Intern',
    company: 'Pythagoras Engineering',
    period: '6 months · 2026',
    detail: 'Contributed to HydroSuite Professional, an engineering desktop application built with Electron and React. Worked across frontend development, IPC communication and Python feature integration.',
  },
  {
    role: 'Virtual Intern',
    company: 'Infosys Springboard 7.0',
    period: '2026',
    detail: 'Collaborated on an Enterprise Procurement System, contributing to application architecture and project development as part of a virtual team.',
  },
]

const education = [
  {
    period: '2023–2027',
    degree: 'B.Tech, Computer Science and Engineering',
    field: 'Artificial Intelligence and Machine Learning',
    school: 'Anil Neerukonda Institute of Technology and Sciences',
  },
  {
    period: '2021–2023',
    degree: 'Intermediate',
    field: 'Mathematics, Physics and Chemistry',
    school: 'Narayana Junior College',
  },
  {
    period: '2021',
    degree: 'Secondary School Certificate',
    field: 'CBSE',
    school: 'CBSE Board',
  },
]

const certifications = [
  'SAP Certified: Generative AI Developer',
  'SAP Certified: Backend Developer for SAP Cloud Application Programming Model',
  'Python Essentials 2, Cisco Networking Academy',
  'Programming Using Java, Infosys Springboard',
  'Data Structures and Algorithms Using Java, Infosys Springboard',
  'Python, HackerRank',
]

const achievements = [
  {
    title: 'SAP Certified Professional',
    detail: 'Earned two SAP certifications in generative AI development and backend development with SAP CAP.',
  },
  {
    title: 'Hack With Vizag 3.0',
    detail: 'Participated with SmartInvest AI, an AI powered investment related project.',
  },
  {
    title: 'Infosys Springboard Internship',
    detail: 'Selected for a virtual internship and collaborated on an Enterprise Procurement System.',
  },
  {
    title: 'Engineering Application Development',
    detail: 'Contributed to HydroSuite Professional during a six month full stack internship.',
  },
  {
    title: 'Technical Skill Development',
    detail: 'Completed learning and certification programs across Java, data structures and algorithms, and Python.',
  },
]

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}

function TaglineReveal() {
  const text = 'I turn complex ideas into clear, reliable and useful digital experiences.'

  useEffect(() => {
    const words = document.querySelectorAll('.tagline-word')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('is-visible')
      })
    }, { threshold: 0.6 })

    words.forEach((word) => observer.observe(word))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="tagline-reveal" aria-label="Personal statement">
      <p>
        {text.split(' ').map((word, index) => (
          <span className="tagline-word" style={{ transitionDelay: `${index * 35}ms` }} key={`${word}-${index}`}>
            {word}{' '}
          </span>
        ))}
      </p>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#top" aria-label="Teja Kumar Tatisetti home">TK</a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="nav-cta" href="#contact">Start a conversation <Arrow /></a>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> Available for opportunities</p>
          <h1>Teja Kumar<br />Tatisetti</h1>
          <p className="hero-role">Full stack developer · Java developer · AI and ML engineering student</p>
          <p className="hero-lead">
            I design and build reliable web applications, practical APIs and polished digital experiences for people and businesses.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore selected work <Arrow /></a>
            <a className="button button-secondary" href="https://github.com/teja-kumar-tatisetti" target="_blank" rel="noreferrer">
              GitHub <Arrow diagonal />
            </a>
          </div>
        </div>
        <div className="hero-portrait">
          <div className="portrait-frame">
            <img src={profileImage} alt="Teja Kumar Tatisetti" />
          </div>
          <div className="portrait-note">
            <span>Based in</span>
            <strong>Visakhapatnam, India</strong>
          </div>
        </div>
      </section>

      <TaglineReveal />

      <section className="work" id="work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>Projects built to solve real problems.</h2>
          </div>
          <a className="text-link" href="https://github.com/teja-kumar-tatisetti?tab=repositories" target="_blank" rel="noreferrer">
            View all repositories <Arrow />
          </a>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-index">{project.number}</div>
              <div className="project-preview">
                <div className="preview-shell">
                  <div className="preview-bar"><i /><i /><i /></div>
                  <div className="preview-screen">
                    <span>{project.category}</span>
                    <strong>{project.title}</strong>
                    <div className="preview-lines"><i /><i /><i /></div>
                  </div>
                </div>
              </div>
              <div className="project-copy">
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <ul>
                  {project.highlights.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <div className="tags">
                  {project.stack.map((item) => <span key={item}>{item}</span>)}
                </div>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noreferrer">View repository <Arrow /></a>
                  {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live site <Arrow diagonal /></a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="experience" id="experience">
        <div className="section-heading light-heading">
          <div>
            <p className="eyebrow">Experience</p>
            <h2>Where I have applied my skills.</h2>
          </div>
        </div>
        <div className="timeline">
          {experience.map((item) => (
            <article className="timeline-item" key={item.company}>
              <p>{item.period}</p>
              <div>
                <h3>{item.role}</h3>
                <strong>{item.company}</strong>
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="skills" id="skills">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Technical profile</p>
            <h2>Skills and tools.</h2>
          </div>
        </div>
        <div className="skill-list">
          {skills.map(([label, value]) => (
            <div className="skill-row" key={label}>
              <strong>{label}</strong>
              <p>{value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="achievements" id="achievements">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Highlights</p>
            <h2>Achievements and momentum.</h2>
          </div>
        </div>
        <div className="achievement-grid">
          {achievements.map((item, index) => (
            <article key={item.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="education" id="education">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Education</p>
            <h2>Academic foundation.</h2>
          </div>
        </div>
        <div className="education-list">
          {education.map((item) => (
            <article key={item.degree}>
              <p>{item.period}</p>
              <div>
                <h3>{item.degree}</h3>
                <strong>{item.field}</strong>
                <p>{item.school}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="certifications" id="certificates">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Learning record</p>
            <h2>Certifications.</h2>
          </div>
        </div>
        <div className="certificate-list">
          {certifications.map((item) => <p key={item}>{item}</p>)}
        </div>
      </section>

      <section className="about" id="about">
        <div className="about-heading">
          <p className="eyebrow">About</p>
          <h2>Building with curiosity and intention.</h2>
        </div>
        <div className="about-copy">
          <p>
            I am Teja Kumar Tatisetti, a Computer Science student specialising in Artificial Intelligence and Machine Learning.
          </p>
          <p>
            I enjoy turning ideas into working software. My work combines full stack development, Java, data structures,
            backend systems and modern interfaces. I am especially interested in products that make technical work simpler and more useful.
          </p>
          <div className="about-services">
            <strong>Available for</strong>
            <p>Internships · Full time roles · Freelance projects · Technical collaborations</p>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <p className="eyebrow">Start a conversation</p>
        <h2>Let's build something<br />useful together.</h2>
        <a className="contact-email" href="mailto:kteja3065@gmail.com">
          kteja3065@gmail.com <Arrow diagonal />
        </a>
        <div className="contact-details">
          <a href="tel:+919676293523">+91 96762 93523</a>
          <a href="https://in.linkedin.com/in/teja-kumar-tatisetti" target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a>
          <a href="https://github.com/teja-kumar-tatisetti" target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a>
        </div>
      </section>

      <footer>
        <strong>Teja Kumar Tatisetti</strong>
        <span>Full stack developer · Visakhapatnam, India</span>
        <span>© 2026</span>
      </footer>
    </main>
  )
}
