import { useEffect, useState } from 'react'

const projects = [
  {
    number: '01',
    title: 'PizzaHub',
    visual: 'pizza',
    category: 'Full stack commerce',
    description: 'A complete pizza ordering and operations platform built for customers and administrators.',
    highlights: ['Role based authentication', 'Cart and checkout', 'Live order tracking', 'Inventory management'],
    stack: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Razorpay'],
    github: 'https://github.com/teja-kumar-tatisetti/Pizza_WorkFlow_MERN',
  },
  {
    number: '02',
    title: 'MERN Blog',
    visual: 'blog',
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
    visual: 'calculations',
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
    }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' })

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
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const profileImage = `${import.meta.env.BASE_URL}portfilo.webp`

  useEffect(() => {
    document.documentElement.classList.add('motion-ready')
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          revealObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' })

    document.querySelectorAll('[data-reveal]').forEach((item) => revealObserver.observe(item))

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id)
      })
    }, { rootMargin: '-25% 0px -65% 0px' })

    document.querySelectorAll('#work, #experience, #about, #contact').forEach((section) => sectionObserver.observe(section))
    return () => {
      revealObserver.disconnect()
      sectionObserver.disconnect()
      document.documentElement.classList.remove('motion-ready')
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <main id="main-content">
      <a className="skip-link" href="#top">Skip to content</a>
      <nav className="nav">
        <a className="brand" href="#top" aria-label="Teja Kumar Tatisetti home">TK</a>
        <div className={`nav-links${menuOpen ? ' menu-open' : ''}`}>
          <a className={activeSection === 'work' ? 'active' : ''} href="#work" onClick={closeMenu}>Work</a>
          <a className={activeSection === 'experience' ? 'active' : ''} href="#experience" onClick={closeMenu}>Experience</a>
          <a className={activeSection === 'about' ? 'active' : ''} href="#about" onClick={closeMenu}>About</a>
          <a className={activeSection === 'contact' ? 'active' : ''} href="#contact" onClick={closeMenu}>Contact</a>
        </div>
        <a className="nav-cta" href="#contact">Discuss an opportunity <Arrow /></a>
        <button className={`menu-toggle${menuOpen ? ' is-open' : ''}`} type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> Available for opportunities</p>
          <h1><span>Teja Kumar</span><br /><span className="hero-last-name">Tatisetti</span></h1>
          <p className="hero-role">Full stack developer <span>·</span> Java developer <span>·</span> AI and ML student</p>
          <p className="hero-lead">
            I turn ideas into reliable web applications and polished digital experiences for people, teams and businesses.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="mailto:kteja3065@gmail.com">Discuss a project <Arrow diagonal /></a>
            <a className="button button-secondary" href="#work">Explore selected work <Arrow /></a>
          </div>
          <div className="hero-proof"><span className="proof-star">✳</span> Internship experience at Pythagoras Engineering and Infosys Springboard</div>
        </div>
        <div className="hero-portrait">
          <div className="portrait-orbit" aria-hidden="true"><span>JAVA</span><span>REACT</span><span>BUILD</span></div>
          <div className="portrait-frame">
            <img src={profileImage} alt="Teja Kumar Tatisetti" />
          </div>
          <div className="portrait-note">
            <span>Based in</span>
            <strong>Visakhapatnam, India</strong>
          </div>
        </div>
      </section>

      <div className="tech-marquee" aria-label="Technologies">
        <div className="marquee-track">
          {[0, 1].map((repeat) => (
            <div className="marquee-group" aria-hidden={repeat === 1} key={repeat}>
              <span>Java</span><i>✳</i><span>React</span><i>✳</i><span>Node.js</span><i>✳</i><span>TypeScript</span><i>✳</i><span>MongoDB</span><i>✳</i><span>Python</span><i>✳</i>
            </div>
          ))}
        </div>
      </div>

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
            <article className="project-card" data-reveal key={project.title}>
              <div className="project-index">{project.number}</div>
              <div className={`project-preview project-preview-${project.visual}`}>
                <div className={`preview-shell preview-shell-${project.visual}`}>
                  <div className="preview-bar"><i /><i /><i /><span>PROJECT VISUALIZATION</span></div>
                  {project.visual === 'pizza' && (
                    <div className="pizza-interface">
                      <div className="preview-sidebar"><b>🍕 PIZZA HUB</b><span>Menu</span><span>My orders</span><span>Account</span></div>
                      <div className="pizza-menu">
                        <div className="preview-menu-heading"><small>FRESH FROM THE OVEN</small><strong>Find your<br />next favorite.</strong><span>Crafted fresh, delivered warm.</span></div>
                        <div className="pizza-dish"><div className="pizza-art"><i /><i /><i /><i /><i /></div><div><b>Garden harvest</b><span>Roasted peppers · basil</span></div><strong>$14</strong></div>
                      </div>
                      <div className="pizza-order"><span>YOUR ORDER</span><strong>Garden harvest</strong><small>1 × classic crust</small><div><span>Subtotal</span><b>$14.00</b></div><span className="preview-action">Continue to checkout</span></div>
                    </div>
                  )}
                  {project.visual === 'blog' && (
                    <div className="blog-interface">
                      <div className="blog-nav"><b>fieldnotes.</b><span>Stories</span><span>Topics</span><span>About</span><span className="preview-action">Write</span></div>
                      <div className="blog-feature"><span>DESIGN · 6 MIN READ</span><strong>Building for the<br />details that matter.</strong><p>Thoughts on making useful software feel human.</p><div className="blog-art"><i /><i /><i /></div></div>
                      <div className="blog-foot"><span>FEATURED STORY</span><b>Small details, better products</b><span>Read story ↗</span></div>
                    </div>
                  )}
                  {project.visual === 'calculations' && (
                    <div className="calc-interface">
                      <div className="calc-nav"><b>ENGINEERING / TOOLS</b><span>Units</span><span>History</span></div>
                      <div className="calc-content"><span>STRUCTURAL TOOLKIT</span><strong>Beam load<br />calculator</strong><p>Calculate a simply supported beam.</p><div className="calc-form"><label>SPAN <b>6.00 m</b></label><label>LOAD <b>12.50 kN/m</b></label></div><div className="calc-result"><span>MAXIMUM MOMENT</span><b>56.25 kN·m</b></div></div>
                    </div>
                  )}
                </div>
                <span className="visual-caption">An illustrative interface concept</span>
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
            <article className="timeline-item" data-reveal key={item.company}>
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
            <div className="skill-row" data-reveal key={label}>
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
            <article data-reveal key={item.title}>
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
            <article data-reveal key={item.degree}>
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
          {certifications.map((item) => <p data-reveal key={item}>{item}</p>)}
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
