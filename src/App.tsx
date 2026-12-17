import { useEffect } from 'react'

const projects = [
  {
    number: '01',
    title: 'PizzaHub',
    category: 'Full stack commerce',
    description: 'A complete pizza ordering platform with authentication, inventory management, payments, real-time order tracking and an admin dashboard.',
    stack: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
    github: 'https://github.com/teja-kumar-tatisetti/Pizza_WorkFlow_MERN',
  },
  {
    number: '02',
    title: 'Jarvis Mini AI',
    category: 'AI experience',
    description: 'A responsive AI assistant interface with modern conversational interactions and a polished product-ready visual system.',
    stack: ['React', 'TypeScript', 'Supabase', 'Vite'],
    github: 'https://github.com/teja-kumar-tatisetti/jarvis-mini-ai',
    live: 'https://jarvis-mini-ai.vercel.app',
  },
  {
    number: '03',
    title: 'MERN Blog',
    category: 'Content platform',
    description: 'A full-stack publishing platform with separate frontend and backend services, REST APIs and a deployed production experience.',
    stack: ['React', 'Express', 'MongoDB', 'REST'],
    github: 'https://github.com/teja-kumar-tatisetti/mern-blog',
    live: 'https://mern-blog-one-pied.vercel.app',
  },
]

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}

function TaglineReveal() {
  const text = 'Useful software should feel clear, reliable, and built for the people using it.'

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
    <section className="tagline-reveal" aria-label="Design principle">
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
        <a className="brand" href="#top" aria-label="Teja home">
          <span>TK</span>
        </a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="nav-cta" href="mailto:kteja3065@gmail.com">
          Let's talk <Arrow />
        </a>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> Available for opportunities</p>
          <h1>Hi, I'm Teja.<br />I build digital products.</h1>
          <p className="hero-lead">
            Full stack developer focused on creating fast, useful and thoughtfully designed software.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore my work <Arrow /></a>
            <a className="button button-secondary" href="https://github.com/teja-kumar-tatisetti" target="_blank" rel="noreferrer">
              GitHub <Arrow diagonal />
            </a>
          </div>
        </div>

        <div className="hero-card" aria-label="Developer profile summary">
          <div className="orb orb-one" />
          <div className="orb orb-two" />
          <div className="code-window">
            <div className="code-bar"><i /><i /><i /></div>
            <pre><code><span>const</span> developer = {'{\n'}
              {'  '}name: <b>"Teja Kumar"</b>,{'\n'}
              {'  '}role: <b>"Full Stack Developer"</b>,{'\n'}
              {'  '}focus: [<b>"Java"</b>, <b>"React"</b>, <b>"AI"</b>],{'\n'}
              {'  '}mission: <b>"Build useful things"</b>{'\n'}
            {'}'}</code></pre>
          </div>
        </div>
      </section>

      <section className="stats" aria-label="Portfolio highlights">
        <div><strong>Java</strong><span>Core language</span></div>
        <div><strong>MERN</strong><span>Primary stack</span></div>
        <div><strong>DSA</strong><span>Problem solving</span></div>
        <div><strong>AI/ML</strong><span>Academic focus</span></div>
      </section>

      <TaglineReveal />

      <section className="work" id="work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>Projects with purpose.</h2>
          </div>
          <a href="https://github.com/teja-kumar-tatisetti?tab=repositories" target="_blank" rel="noreferrer">
            View all projects <Arrow />
          </a>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-top">
                <span>{project.number}</span>
                <span>{project.category}</span>
              </div>
              <div className="project-preview">
                <div className="preview-browser">
                  <div className="preview-bar"><i /><i /><i /></div>
                  <div className="preview-content">
                    <span className="preview-label">{project.category}</span>
                    <strong>{project.title}</strong>
                  </div>
                </div>
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">
                  {project.stack.map((item) => <span key={item}>{item}</span>)}
                </div>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noreferrer">View code <Arrow /></a>
                  {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live site <Arrow diagonal /></a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <div>
          <p className="eyebrow">About me</p>
          <h2>Curious by nature.<br />Builder by practice.</h2>
        </div>
        <div className="about-copy">
          <p>
            I'm Teja Kumar Tatisetti, a B.Tech CSE (AI & ML) student based in Visakhapatnam.
            I turn ideas into practical applications through clean interfaces, reliable APIs and
            thoughtful engineering.
          </p>
          <p>
            My interests include full-stack development, Java, data structures, backend systems
            and applied AI. I'm looking to contribute to meaningful products and grow with a strong team.
          </p>
          <div className="about-actions">
            <a className="button button-primary" href="https://in.linkedin.com/in/teja-kumar-tatisetti" target="_blank" rel="noreferrer">
              Connect on LinkedIn <Arrow diagonal />
            </a>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <p className="eyebrow">Start a conversation</p>
        <h2>Have a project or<br />opportunity in mind?</h2>
        <a className="contact-link" href="mailto:kteja3065@gmail.com">
          kteja3065@gmail.com <Arrow diagonal />
        </a>
      </section>

      <footer>
        <span>© 2026 Teja Kumar Tatisetti</span>
        <div>
          <a href="https://github.com/teja-kumar-tatisetti" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://in.linkedin.com/in/teja-kumar-tatisetti" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </footer>
    </main>
  )
}
