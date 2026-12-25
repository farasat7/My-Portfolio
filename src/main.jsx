import React from 'react'
import { createRoot } from 'react-dom/client'
import { motion } from 'framer-motion'
import {
  ArrowDown, ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail,
  MapPin, Code2, Sparkles, BrainCircuit, Database, Cloud, Globe2,
  ExternalLink, Layers3, Cpu, Braces, Rocket
} from 'lucide-react'
import FluidBackground from './FluidBackground'
import './styles.css'

const profile = {
  name: 'Farasat Shahkaar',
  email: 'farasat7867@gmail.com',
  city: 'Noida, Uttar Pradesh',
  linkedin: 'https://www.linkedin.com/in/farasat-shahkaar',
  github: 'https://github.com/farasat7',
  graduation: '2026',
  photo: '/farasat-profile.webp'
}

const projects = [
  {
    number: '01',
    label: 'DESKTOP SOFTWARE',
    title: 'S S Diagnostic Centre',
    description: 'A billing application built to support diagnostic-centre workflows, with a focus on making everyday billing tasks simpler and more organised.',
    stack: ['Python', 'Streamlit'],
    icon: <Layers3 />,
    tone: 'violet',
    links: [{ label: 'GitHub profile', href: profile.github, icon: <Github /> }]
  },
  {
    number: '02',
    label: 'WEB APPLICATION',
    title: 'Voltix',
    description: 'A responsive e-commerce storefront with product browsing and connected backend services, deployed as a public web application.',
    stack: ['React', 'JavaScript', 'Supabase', 'Vercel'],
    icon: <Globe2 />,
    tone: 'mint',
    links: [
      { label: 'Live website', href: 'https://voltix-ecommerce-mauve.vercel.app', icon: <ExternalLink /> },
      { label: 'GitHub profile', href: profile.github, icon: <Github /> }
    ]
  },
  {
    number: '03',
    label: 'AI APPLICATION',
    title: 'Emotion-Aware AI Chatbot',
    description: 'An AI-powered chatbot concept exploring emotion-aware interactions and supportive, context-sensitive conversations.',
    stack: ['Python', 'Streamlit', 'AI / ML'],
    icon: <BrainCircuit />,
    tone: 'orange',
    links: [{ label: 'GitHub profile', href: profile.github, icon: <Github /> }]
  }
]

const skillGroups = [
  { title: 'Programming', note: 'Building the logic', icon: <Code2 />, items: ['Python', 'Java', 'JavaScript'] },
  { title: 'Web development', note: 'Interfaces & experiences', icon: <Globe2 />, items: ['HTML', 'CSS', 'React'] },
  { title: 'Data & backend', note: 'Working with information', icon: <Database />, items: ['SQL', 'Supabase', 'NumPy', 'Pandas'] },
  { title: 'AI & cloud', note: 'Exploring what comes next', icon: <BrainCircuit />, items: ['Generative AI', 'AWS', 'Streamlit'] }
]

const rise = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: .65, ease: [0.22, 1, 0.36, 1] } }
}

function SectionLabel({ number, children }) {
  return <div className="section-label"><span>{number}</span><i />{children}</div>
}

function AiMark() {
  return (
    <span className="brand-symbol ai-mark" aria-label="AI-inspired neural network symbol">
      <svg viewBox="0 0 40 40" role="img" aria-hidden="true">
        <path className="ai-network-lines" d="M20 6.8 29.2 12 32 22 24.7 31 14 31.5 7 22.5 10.3 12.2 20 6.8ZM10.3 12.2 24.7 31M7 22.5 29.2 12M20 6.8 20 20M32 22 20 20 14 31.5" />
        <circle className="ai-node node-a" cx="20" cy="6.8" r="2.1" />
        <circle className="ai-node node-b" cx="29.2" cy="12" r="2" />
        <circle className="ai-node node-c" cx="32" cy="22" r="2" />
        <circle className="ai-node node-d" cx="24.7" cy="31" r="2" />
        <circle className="ai-node node-e" cx="14" cy="31.5" r="2" />
        <circle className="ai-node node-f" cx="7" cy="22.5" r="2" />
        <circle className="ai-node node-g" cx="10.3" cy="12.2" r="2" />
        <circle className="ai-core" cx="20" cy="20" r="4" />
      </svg>
      <span className="ai-mark-glow" />
    </span>
  )
}

function App() {
  return (
    <div className="site-shell">
      <FluidBackground />
      <div className="noise" aria-hidden="true" />
      <div className="ambient ambient-a" aria-hidden="true" />
      <div className="ambient ambient-b" aria-hidden="true" />
      <div className="background-grid" aria-hidden="true" />

      <header className="nav wrap">
        <a className="brand" href="#home" aria-label="Farasat Shahkaar home">
          <AiMark />
          <span>FARASAT SHAHKAAR</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#skills">Toolkit</a>
          <a href="#work">Work</a>
          <a href="#education">Education</a>
        </nav>
        <a className="nav-contact" href="#contact">Let's connect <ArrowUpRight size={15} /></a>
      </header>

      <main>
        <section className="hero wrap" id="home">
          <div className="hero-copy">
            <motion.div className="availability" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }}>
              <span className="availability-dot" /> SOFTWARE DEVELOPER <span className="availability-divider">/</span> NOIDA, INDIA
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .08 }}>
              I turn ideas<br />into <span className="gradient-word">working</span><br />software<span className="lime-period">.</span>
            </motion.h1>
            <motion.p className="hero-description" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .2 }}>
              I'm <strong>Farasat Shahkaar</strong> — a Computer Science developer interested in Python, web technologies and AI-powered applications. I learn by building things that solve real problems.
            </motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .3 }}>
              <a className="button button-main" href="#work">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-outline" href={`mailto:${profile.email}`}>Contact me <ArrowDownRight size={16} /></a>
            </motion.div>
            <motion.div className="hero-socials" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .5 }}>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
              <a href={`mailto:${profile.email}`}><Mail size={16} /> Email</a>
            </motion.div>
          </div>

          <motion.div className="portrait-stage" initial={{ opacity: 0, scale: .92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .9, delay: .12, ease: [0.22, 1, 0.36, 1] }}>
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="portrait-halo" />
            <div className="portrait-frame">
              <img src={profile.photo} alt="Portrait of Farasat Shahkaar" />
              <div className="portrait-gradient" />
              <div className="portrait-caption">
                <span className="caption-kicker">THE PERSON BEHIND THE CODE</span>
                <strong>Farasat Shahkaar</strong>
                <span><MapPin size={12} /> Noida, Uttar Pradesh</span>
              </div>
            </div>
            <motion.div className="floating-code" animate={{ y: [0, -8, 0], rotate: [0, .6, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}>
              <div className="window-dots"><i /><i /><i /><span>hello.py</span></div>
              <code><b>def</b> build_ideas():<br />&nbsp;&nbsp;<em>return</em> curiosity + code</code>
              <div className="code-status"><span /> always learning</div>
            </motion.div>
            <motion.div className="floating-orbit-tag" animate={{ y: [0, 9, 0], rotate: [0, -3, 0] }} transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}>
              <Sparkles size={15} /> <span>Ideas in motion</span>
            </motion.div>
            <div className="hero-cross cross-a">✳</div><div className="hero-cross cross-b">✳</div>
          </motion.div>

          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        </section>

        <div className="marquee" aria-label="Technologies">
          <div className="marquee-track">
            {['PYTHON', 'REACT', 'GENERATIVE AI', 'JAVASCRIPT', 'AWS', 'SQL', 'STREAMLIT', 'PYTHON', 'REACT', 'GENERATIVE AI', 'JAVASCRIPT', 'AWS', 'SQL', 'STREAMLIT'].map((item, i) => <span key={i}>{item}<i>✳</i></span>)}
          </div>
        </div>

        <section className="section wrap about-section" id="about">
          <SectionLabel number="01">A LITTLE CONTEXT</SectionLabel>
          <div className="about-layout">
            <motion.h2 variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true }}>Curious mind.<br /><span className="muted-title">Builder mindset.</span></motion.h2>
            <motion.div className="about-body" variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <p>I enjoy taking an idea from a rough concept to something people can actually use. My projects have given me experience across desktop software, e-commerce and AI-powered applications.</p>
              <p>I'm a Computer Science Engineering student at Galgotias University, with 2026 as my graduation year. I'm continuing to strengthen my fundamentals while exploring practical ways to use technology.</p>
              <a className="inline-link" href={profile.github} target="_blank" rel="noreferrer">A little more on GitHub <ArrowUpRight size={15} /></a>
            </motion.div>
          </div>
          <div className="about-facts">
            <div><strong>03</strong><span>Featured projects</span></div>
            <div><strong>2026</strong><span>Graduation year</span></div>
            <div><strong>∞</strong><span>Ideas to explore</span></div>
            <div className="fact-note"><Sparkles size={17} /><span>Learning through<br />hands-on building</span></div>
          </div>
        </section>

        <section className="section toolkit-section" id="skills">
          <div className="wrap">
            <SectionLabel number="02">THE TOOLKIT</SectionLabel>
            <div className="section-intro">
              <motion.h2 variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true }}>Tools I reach for<span className="lime-period">.</span></motion.h2>
              <p>A growing set of technologies I use to create, experiment and bring digital ideas to life.</p>
            </div>
            <div className="toolkit-grid">
              {skillGroups.map((group, i) => (
                <motion.article className="toolkit-card" key={group.title} variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * .07 }}>
                  <div className="toolkit-card-top"><span className="toolkit-icon">{group.icon}</span><span className="toolkit-index">0{i + 1}</span></div>
                  <h3>{group.title}</h3><p>{group.note}</p>
                  <div className="skill-chips">{group.items.map(item => <span key={item}>{item}</span>)}</div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="section wrap work-section" id="work">
          <SectionLabel number="03">SELECTED WORK</SectionLabel>
          <div className="section-intro work-intro">
            <motion.h2 variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true }}>Made with purpose<span className="lime-period">.</span></motion.h2>
            <p>A few projects where I explored software, the web and applied AI.</p>
          </div>
          <div className="project-stack-list">
            {projects.map((project, i) => (
              <motion.article className={`project-panel ${project.tone}`} key={project.number} variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <div className="project-left">
                  <div className="project-label"><span>{project.number}</span>{project.label}</div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tech">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
                  <div className="project-actions">
                    {project.links.map(link => <a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.icon}{link.label}<ArrowUpRight size={13} /></a>)}
                  </div>
                </div>
                <div className="project-visual">
                  <div className="visual-backdrop" />
                  <div className="visual-ring ring-one" /><div className="visual-ring ring-two" />
                  <div className="visual-symbol">{project.icon}</div>
                  <div className="visual-floating-label">{project.number} / {project.label}</div>
                  <div className="visual-spark">✳</div>
                </div>
              </motion.article>
            ))}
          </div>
          <p className="repo-note">The available code links currently open your GitHub profile. Add individual repository URLs when you are ready to feature each source repository.</p>
        </section>

        <section className="section approach-section">
          <div className="wrap">
            <SectionLabel number="04">HOW I LIKE TO WORK</SectionLabel>
            <div className="approach-grid">
              <div><span className="approach-no">01</span><Braces /><h3>Understand</h3><p>Start with the problem, the people using it and what a useful outcome looks like.</p></div>
              <div><span className="approach-no">02</span><Rocket /><h3>Build</h3><p>Turn the idea into a working solution, test it and improve the experience.</p></div>
              <div><span className="approach-no">03</span><Sparkles /><h3>Keep learning</h3><p>Reflect on what worked, explore better approaches and keep moving forward.</p></div>
            </div>
          </div>
        </section>

        <section className="section wrap education-section" id="education">
          <SectionLabel number="05">EDUCATION</SectionLabel>
          <div className="education-panel">
            <div className="education-mark"><Cpu size={25} /></div>
            <div className="education-details">
              <span className="education-date">2026 · GRADUATION YEAR</span>
              <h3>Bachelor of Technology</h3>
              <p>Computer Science Engineering · Galgotias University</p>
              <span className="education-location"><MapPin size={13} /> Greater Noida, Uttar Pradesh</span>
            </div>
            <div className="education-stamp">B.TECH<br /><b>CSE</b></div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-glow" />
          <div className="wrap contact-inner">
            <SectionLabel number="06">START A CONVERSATION</SectionLabel>
            <motion.h2 variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true }}>Something good<br />starts with <span className="gradient-word">hello.</span></motion.h2>
            <p>Interested in working together, discussing an idea or talking about an opportunity? I'd be glad to connect.</p>
            <a className="button button-main contact-button" href={`mailto:${profile.email}`}>Say hello <ArrowUpRight size={17} /></a>
            <div className="contact-grid">
              <a href={`mailto:${profile.email}`}><Mail /><span><small>EMAIL</small>{profile.email}</span><ArrowUpRight className="contact-arrow" /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin /><span><small>LINKEDIN</small>Connect with me</span><ArrowUpRight className="contact-arrow" /></a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github /><span><small>GITHUB</small>Explore my code</span><ArrowUpRight className="contact-arrow" /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <a className="brand" href="#home"><AiMark /><span>FARASAT SHAHKAAR</span></a>
        <span>Built with curiosity, code & a lot of coffee.</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
