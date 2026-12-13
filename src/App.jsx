import { useEffect, useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import {
  ArrowUpRight,
  BriefcaseBusiness,
  ChevronRight,
  Mail,
  Menu,
  Search,
  Settings,
  X,
} from 'lucide-react'
import './App.css'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null

const defaults = {
  name: 'Olu-Dada Daniel Okotoni',
  title: 'Full-stack Developer',
  subtitle: 'Software developer',
  bio: 'Electronic & Electrical Engineering undergraduate. I use code to solve problems and build useful digital experiences.',
  email: 'danieloludada@gmail.com',
  github: 'https://github.com/9iceguy',
  twitter: 'https://x.com/DadaOlu54110',
  linkedin: '',
  accent: '#5bc4d4',
  nav: ['About', 'Projects', 'Articles', 'Learning'],
}

const fallbackProjects = [
  { name: 'Quant-Trader', description: 'A Python project for quantitative trading experiments.', language: 'Python', url: 'https://github.com/9iceguy/Quant-Trader', stars: 0 },
  { name: 'Study-Desk', description: 'An offline web platform for integrating LLMs into effective studying.', language: 'TypeScript', url: 'https://github.com/9iceguy/Study-Desk', stars: 1 },
  { name: 'Gravity-sim', description: 'A gravitational simulation project.', language: 'Python', url: 'https://github.com/9iceguy/Gravity-sim', stars: 0 },
]

function App() {
  const [content, setContent] = useState(defaults)
  const [githubProjects, setGithubProjects] = useState([])
  const [customProjects, setCustomProjects] = useState([])
  const [posts, setPosts] = useState([])
  const [session, setSession] = useState(null)
  const [adminOpen, setAdminOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [login, setLogin] = useState({ email: '', password: '' })
  const [message, setMessage] = useState({ name: '', email: '', body: '' })
  const [status, setStatus] = useState('')

  useEffect(() => {
    fetch('https://api.github.com/users/9iceguy/repos?sort=updated&per_page=6')
      .then((response) => response.json())
      .then((repos) => {
        if (Array.isArray(repos)) {
          setGithubProjects(repos.filter((repo) => !repo.fork).map((repo) => ({
            name: repo.name,
            description: repo.description || 'No description provided.',
            language: repo.language || 'Code',
            url: repo.html_url,
            stars: repo.stargazers_count,
          })))
        }
      })
      .catch(() => setGithubProjects(fallbackProjects))

    if (!supabase) return

    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
    })

    Promise.all([
      supabase.from('site_content').select('*').eq('id', 1).maybeSingle(),
      supabase.from('projects').select('*').order('sort_order', { ascending: true }),
      supabase.from('posts').select('*').eq('published', true).order('created_at', { ascending: false }),
    ]).then(([site, projects, articles]) => {
      if (site.data) setContent({ ...defaults, ...site.data })
      if (projects.data) setCustomProjects(projects.data)
      if (articles.data) setPosts(articles.data)
    })

    supabase.from('analytics').insert({ path: window.location.pathname, event: 'page_view' })

    return () => listener.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', content.accent || defaults.accent)
  }, [content.accent])

  const handleLogin = async (event) => {
    event.preventDefault()
    setStatus('Signing in...')
    if (!supabase) {
      setStatus('Supabase environment variables are not configured.')
      return
    }
    const { error } = await supabase.auth.signInWithPassword(login)
    setStatus(error ? error.message : 'Signed in.')
  }

  const saveContent = async (event) => {
    event.preventDefault()
    if (!supabase) return
    setStatus('Saving...')
    const { error } = await supabase.from('site_content').upsert({ id: 1, ...content })
    setStatus(error ? error.message : 'Portfolio content saved.')
  }

  const sendMessage = async (event) => {
    event.preventDefault()
    if (!supabase) {
      setStatus('Contact form is ready, but Supabase is not configured.')
      return
    }
    setStatus('Sending...')
    const { error } = await supabase.from('messages').insert(message)
    setStatus(error ? error.message : 'Message sent. Thank you!')
    if (!error) setMessage({ name: '', email: '', body: '' })
  }

  const signOut = async () => {
    await supabase?.auth.signOut()
  }

  const projects = customProjects.length ? customProjects : (githubProjects.length ? githubProjects : fallbackProjects)

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Home">
          <span>{content.name.split(' ')[0]}</span>Folio
        </a>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          {content.nav.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="icon-button" type="button" aria-label="Search" onClick={() => setSearchOpen(!searchOpen)}>
            {searchOpen ? <X size={18} /> : <Search size={18} />}
          </button>
          <button className="icon-button" type="button" aria-label="Open admin" onClick={() => setAdminOpen(true)}>
            <Settings size={18} />
          </button>
          <button className="menu-button" type="button" aria-label="Menu" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {searchOpen && (
        <div className="search-panel">
          <Search size={17} />
          <input autoFocus aria-label="Search portfolio" placeholder="Search portfolio" />
        </div>
      )}

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Hello! I'm</p>
          <h1>{content.title}</h1>
          <p className="role">{content.subtitle}</p>
        </div>
        <article className="profile-card" id="about">
          <div className="portrait">
            <img
              src="https://avatars.githubusercontent.com/u/113145746?v=4"
              alt={content.name}
            />
          </div>
          <div className="profile-copy">
            <p className="card-label">About</p>
            <p>{content.bio}</p>
            <div className="profile-links">
              <a href={content.github} target="_blank" rel="noreferrer" aria-label="GitHub">GH</a>
              {content.linkedin && <a href={content.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>}
              <a href={`mailto:${content.email}`} aria-label="Email"><Mail size={18} /></a>
            </div>
          </div>
        </article>
      </section>

      <section className="work-strip" id="projects">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>Projects</h2>
          </div>
          <a className="text-link" href={content.github} target="_blank" rel="noreferrer">View GitHub <ArrowUpRight size={16} /></a>
        </div>
        <div className="project-grid">
          {projects.slice(0, 6).map((project) => (
            <a className="project-card" href={project.url || project.homepage || content.github} target="_blank" rel="noreferrer" key={project.id || project.name}>
              <div className="project-meta">
                <span>{project.language || 'Project'}</span>
                {project.stars !== undefined && <span>{project.stars} stars</span>}
              </div>
              <h3>{project.name}</h3>
              <p>{project.description || 'A project built with curiosity and care.'}</p>
              <ChevronRight className="project-arrow" size={18} />
            </a>
          ))}
        </div>
      </section>

      <section className="two-column" id="articles">
        <div className="articles">
          <p className="eyebrow">Writing</p>
          <h2>Latest articles</h2>
          {posts.length ? posts.map((post) => (
            <article className="article-row" key={post.id}>
              <span>{new Date(post.created_at).toLocaleDateString()}</span>
              <h3>{post.title}</h3>
              <p>{post.summary}</p>
            </article>
          )) : (
            <article className="article-row">
              <span>Notes</span>
              <h3>How I approach useful software</h3>
              <p>Thoughtful systems, readable code, and solutions grounded in real problems.</p>
            </article>
          )}
        </div>
        <div className="learning" id="learning">
          <p className="eyebrow">Currently learning</p>
          <h2>Growing every day</h2>
          <div className="skill-list">
            <span>React</span><span>Python</span><span>TypeScript</span><span>Supabase</span><span>Systems</span>
          </div>
          <div className="experience">
            <BriefcaseBusiness size={20} />
            <div><strong>Open to opportunities</strong><p>Engineering, software, and collaborative problem-solving.</p></div>
          </div>
        </div>
      </section>

      <footer>
        <div>
          <p className="eyebrow">Get in touch</p>
          <h2>Let's build something meaningful.</h2>
        </div>
        <form className="contact-form" onSubmit={sendMessage}>
          <input required value={message.name} onChange={(e) => setMessage({ ...message, name: e.target.value })} placeholder="Name" />
          <input required type="email" value={message.email} onChange={(e) => setMessage({ ...message, email: e.target.value })} placeholder="Email" />
          <textarea required value={message.body} onChange={(e) => setMessage({ ...message, body: e.target.value })} placeholder="Tell me about your project" />
          <button type="submit">Send message <ArrowUpRight size={16} /></button>
        </form>
      </footer>
      {status && <div className="toast">{status}</div>}

      {adminOpen && (
        <div className="drawer-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setAdminOpen(false)}>
          <aside className="admin-drawer">
            <div className="drawer-heading">
              <div><p className="eyebrow">Backend</p><h2>Admin</h2></div>
              <button className="icon-button" type="button" onClick={() => setAdminOpen(false)}><X size={18} /></button>
            </div>
            {!session ? (
              <form className="admin-form" onSubmit={handleLogin}>
                <label>Email<input required type="email" value={login.email} onChange={(e) => setLogin({ ...login, email: e.target.value })} /></label>
                <label>Password<input required type="password" value={login.password} onChange={(e) => setLogin({ ...login, password: e.target.value })} /></label>
                <button type="submit">Sign in</button>
              </form>
            ) : (
              <>
                <form className="admin-form" onSubmit={saveContent}>
                  <label>Name<input value={content.name} onChange={(e) => setContent({ ...content, name: e.target.value })} /></label>
                  <label>Title<input value={content.title} onChange={(e) => setContent({ ...content, title: e.target.value })} /></label>
                  <label>Subtitle<input value={content.subtitle} onChange={(e) => setContent({ ...content, subtitle: e.target.value })} /></label>
                  <label>Bio<textarea value={content.bio} onChange={(e) => setContent({ ...content, bio: e.target.value })} /></label>
                  <label>Email<input type="email" value={content.email} onChange={(e) => setContent({ ...content, email: e.target.value })} /></label>
                  <label>GitHub<input value={content.github} onChange={(e) => setContent({ ...content, github: e.target.value })} /></label>
                  <label>LinkedIn<input value={content.linkedin} onChange={(e) => setContent({ ...content, linkedin: e.target.value })} /></label>
                  <label>Accent color<input type="color" value={content.accent} onChange={(e) => setContent({ ...content, accent: e.target.value })} /></label>
                  <button type="submit">Save changes</button>
                </form>
                <button className="signout" type="button" onClick={signOut}>Sign out</button>
              </>
            )}
          </aside>
        </div>
      )}
    </main>
  )
}

export default App
