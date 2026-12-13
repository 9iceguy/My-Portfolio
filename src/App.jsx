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
  learning_skills: ['React', 'Python', 'TypeScript', 'Supabase', 'Systems'],
  opportunity_title: 'Open to opportunities',
  opportunity_text: 'Engineering, software, and collaborative problem-solving.',
}

const fallbackProjects = [
  { name: 'My-Portfolio', description: 'My personal portfolio website.', language: 'JavaScript', url: 'https://github.com/9iceguy/My-Portfolio', github_url: 'https://github.com/9iceguy/My-Portfolio', project_type: 'software', collaborators: [], stars: 0 },
  { name: 'Quant-Trader', description: 'A Python project for quantitative trading experiments.', language: 'Python', url: 'https://github.com/9iceguy/Quant-Trader', github_url: 'https://github.com/9iceguy/Quant-Trader', project_type: 'software', collaborators: [], stars: 0 },
  { name: 'Money-wise', description: 'A JavaScript personal finance project.', language: 'JavaScript', url: 'https://github.com/9iceguy/Money-wise', github_url: 'https://github.com/9iceguy/Money-wise', project_type: 'software', collaborators: [], stars: 0 },
  { name: 'Gravity-sim', description: '3D Gravity Simulator: a C++17 planetary-motion visualizer using NASA/JPL Horizons state vectors.', language: 'C', url: 'https://github.com/9iceguy/Gravity-sim', github_url: 'https://github.com/9iceguy/Gravity-sim', project_type: 'software', collaborators: [], stars: 0 },
  { name: 'Neo-Ronin', description: 'A Python project.', language: 'Python', url: 'https://github.com/9iceguy/Neo-Ronin', github_url: 'https://github.com/9iceguy/Neo-Ronin', project_type: 'software', collaborators: [], stars: 0 },
  { name: 'Other-Worlds', description: 'A CSS project.', language: 'CSS', url: 'https://github.com/9iceguy/Other-Worlds', github_url: 'https://github.com/9iceguy/Other-Worlds', project_type: 'software', collaborators: [], stars: 0 },
  { name: 'Social-media-manager', description: 'A React, Node.js, Express, and SQLite social media management workspace.', language: 'TypeScript', url: 'https://github.com/9iceguy/Social-media-manager', github_url: 'https://github.com/9iceguy/Social-media-manager', project_type: 'software', collaborators: [], stars: 0 },
  { name: 'Study-Desk', description: 'An offline web platform for integrating LLMs into effective studying. Built collaboratively for the 2026 OSCA Ife Hackathon.', language: 'TypeScript', url: 'https://github.com/9iceguy/Study-Desk', github_url: 'https://github.com/9iceguy/Study-Desk', project_type: 'software', collaborators: ['Hackathon team'], stars: 1 },
  { name: 'EEE-project', description: 'OAU EEE student records platform and controlled identity-terminal integration.', language: 'JavaScript', url: 'https://github.com/9iceguy/EEE-project', github_url: 'https://github.com/9iceguy/EEE-project', project_type: 'software', collaborators: [], stars: 0 },
  { name: 'glitch-game', description: 'A game for the Glitch server.', language: 'Code', url: 'https://github.com/9iceguy/glitch-game', github_url: 'https://github.com/9iceguy/glitch-game', project_type: 'software', collaborators: [], stars: 0 },
  { name: 'glitch-server', description: 'A Python server project.', language: 'Python', url: 'https://github.com/9iceguy/glitch-server', github_url: 'https://github.com/9iceguy/glitch-server', project_type: 'software', collaborators: [], stars: 0 },
  { name: 'npfn-BE', description: 'A JavaScript backend project.', language: 'JavaScript', url: 'https://github.com/9iceguy/npfn-BE', github_url: 'https://github.com/9iceguy/npfn-BE', project_type: 'software', collaborators: [], stars: 0 },
  { name: 'npfn', description: 'A JavaScript project.', language: 'JavaScript', url: 'https://github.com/9iceguy/npfn', github_url: 'https://github.com/9iceguy/npfn', project_type: 'software', collaborators: [], stars: 1 },
  { name: 'firsttimer', description: 'A JavaScript project.', language: 'JavaScript', url: 'https://github.com/9iceguy/firsttimer', github_url: 'https://github.com/9iceguy/firsttimer', project_type: 'software', collaborators: [], stars: 0 },
]

const emptyProject = {
  name: '',
  description: '',
  language: '',
  project_type: 'software',
  github_url: '',
  drive_url: '',
  homepage: '',
  collaborators: '',
  sort_order: 0,
  published: true,
  stars: 0,
}

const emptyPost = {
  title: '',
  summary: '',
  body: '',
  published: false,
}

const getNetworkErrorMessage = (error) => {
  if (error instanceof TypeError) return 'Network request failed. Check your internet connection and Supabase environment variables.'
  return error?.message || 'The request failed.'
}

function App() {
  const [content, setContent] = useState(defaults)
  const [githubProjects, setGithubProjects] = useState([])
  const [customProjects, setCustomProjects] = useState([])
  const [posts, setPosts] = useState([])
  const [adminPosts, setAdminPosts] = useState([])
  const [session, setSession] = useState(null)
  const [adminOpen, setAdminOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [login, setLogin] = useState({ email: '', password: '' })
  const [message, setMessage] = useState({ name: '', email: '', body: '' })
  const [status, setStatus] = useState('')
  const [projectDraft, setProjectDraft] = useState(emptyProject)
  const [editingProjectId, setEditingProjectId] = useState(null)
  const [postDraft, setPostDraft] = useState(emptyPost)
  const [editingPostId, setEditingPostId] = useState(null)

  useEffect(() => {
    fetch('https://api.github.com/users/9iceguy/repos?sort=updated&per_page=100')
      .then((response) => {
        if (!response.ok) throw new Error(`GitHub API returned ${response.status}`)
        return response.json()
      })
      .then((repos) => {
        if (Array.isArray(repos)) {
          setGithubProjects(repos.map((repo) => ({
            name: repo.name,
            description: repo.description || 'No description provided.',
            language: repo.language || 'Code',
            url: repo.html_url,
            github_url: repo.html_url,
            project_type: 'software',
            collaborators: repo.fork ? ['Collaborative repository'] : [],
            stars: repo.stargazers_count,
          })))
        }
      })
      .catch(() => setGithubProjects(fallbackProjects))

    if (!supabase) return

    supabase.auth.getSession().then(({ data, error }) => {
      if (error) setStatus(getNetworkErrorMessage(error))
      setSession(data?.session || null)
      if (data?.session) {
        supabase.from('posts').select('*').order('created_at', { ascending: false })
          .then(({ data: allPosts }) => allPosts && setAdminPosts(allPosts))
      }
    }).catch((error) => setStatus(getNetworkErrorMessage(error)))
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
      if (nextSession) {
        supabase.from('posts').select('*').order('created_at', { ascending: false })
          .then(({ data: allPosts }) => allPosts && setAdminPosts(allPosts))
      }
    })

    Promise.all([
      supabase.from('site_content').select('*').eq('id', 1).maybeSingle(),
      supabase.from('projects').select('*').order('sort_order', { ascending: true }),
      supabase.from('posts').select('*').eq('published', true).order('created_at', { ascending: false }),
    ]).then(([site, projects, articles]) => {
      if (site.data) setContent({ ...defaults, ...site.data })
      if (projects.data) setCustomProjects(projects.data)
      if (articles.data) setPosts(articles.data)
    }).catch((error) => setStatus(getNetworkErrorMessage(error)))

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
    try {
      const { error } = await supabase.auth.signInWithPassword(login)
      setStatus(error ? getNetworkErrorMessage(error) : 'Signed in.')
    } catch (error) {
      setStatus(getNetworkErrorMessage(error))
    }
  }

  const saveContent = async (event) => {
    event.preventDefault()
    if (!supabase) return
    setStatus('Saving...')
    try {
      const { error } = await supabase.from('site_content').upsert({ id: 1, ...content })
      setStatus(error ? getNetworkErrorMessage(error) : 'Portfolio content saved.')
    } catch (error) {
      setStatus(getNetworkErrorMessage(error))
    }
  }

  const sendMessage = async (event) => {
    event.preventDefault()
    if (!supabase) {
      setStatus('Contact form is ready, but Supabase is not configured.')
      return
    }
    setStatus('Sending...')
    try {
      const { error } = await supabase.from('messages').insert(message)
      setStatus(error ? getNetworkErrorMessage(error) : 'Message sent. Thank you!')
      if (!error) setMessage({ name: '', email: '', body: '' })
    } catch (error) {
      setStatus(getNetworkErrorMessage(error))
    }
  }

  const signOut = async () => {
    await supabase?.auth.signOut()
  }

  const refreshProjects = async () => {
    if (!supabase) return
    try {
      const { data, error } = await supabase.from('projects').select('*').order('sort_order', { ascending: true })
      if (error) setStatus(getNetworkErrorMessage(error))
      else if (data) setCustomProjects(data)
    } catch (error) {
      setStatus(getNetworkErrorMessage(error))
    }
  }

  const refreshPosts = async () => {
    if (!supabase) return
    try {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false })
      if (error) setStatus(getNetworkErrorMessage(error))
      else if (data) {
        setAdminPosts(data)
        setPosts(data.filter((post) => post.published))
      }
    } catch (error) {
      setStatus(getNetworkErrorMessage(error))
    }
  }

  const editProject = (project) => {
    setEditingProjectId(project.id)
    setProjectDraft({
      name: project.name || '',
      description: project.description || '',
      language: project.language || '',
      project_type: project.project_type || 'software',
      github_url: project.github_url || project.url || '',
      drive_url: project.drive_url || '',
      homepage: project.homepage || '',
      collaborators: (project.collaborators || []).join(', '),
      sort_order: project.sort_order || 0,
      published: project.published !== false,
      stars: project.stars || 0,
    })
  }

  const resetProjectDraft = () => {
    setEditingProjectId(null)
    setProjectDraft(emptyProject)
  }

  const saveProject = async (event) => {
    event.preventDefault()
    if (!supabase) {
      setStatus('Supabase environment variables are not configured.')
      return
    }

    const collaborators = projectDraft.collaborators
      .split(',')
      .map((name) => name.trim())
      .filter(Boolean)

    const payload = {
      ...projectDraft,
      collaborators,
      sort_order: Number(projectDraft.sort_order) || 0,
      stars: Number(projectDraft.stars) || 0,
    }

    setStatus(editingProjectId ? 'Updating project...' : 'Adding project...')
    try {
      const query = editingProjectId
        ? supabase.from('projects').update(payload).eq('id', editingProjectId)
        : supabase.from('projects').insert(payload)
      const { error } = await query

      if (error) {
        setStatus(getNetworkErrorMessage(error))
        return
      }

      setStatus(editingProjectId ? 'Project updated.' : 'Project added.')
      resetProjectDraft()
      await refreshProjects()
    } catch (error) {
      setStatus(getNetworkErrorMessage(error))
    }
  }

  const deleteProject = async (projectId) => {
    if (!supabase) return
    setStatus('Deleting project...')
    try {
      const { error } = await supabase.from('projects').delete().eq('id', projectId)
      if (error) {
        setStatus(getNetworkErrorMessage(error))
        return
      }
      if (editingProjectId === projectId) resetProjectDraft()
      await refreshProjects()
      setStatus('Project deleted.')
    } catch (error) {
      setStatus(getNetworkErrorMessage(error))
    }
  }

  const editPost = (post) => {
    setEditingPostId(post.id)
    setPostDraft({
      title: post.title || '',
      summary: post.summary || '',
      body: post.body || '',
      published: post.published !== false,
    })
  }

  const resetPostDraft = () => {
    setEditingPostId(null)
    setPostDraft(emptyPost)
  }

  const savePost = async (event) => {
    event.preventDefault()
    if (!supabase) {
      setStatus('Supabase environment variables are not configured.')
      return
    }

    setStatus(editingPostId ? 'Updating article...' : 'Adding article...')
    try {
      const query = editingPostId
        ? supabase.from('posts').update(postDraft).eq('id', editingPostId)
        : supabase.from('posts').insert(postDraft)
      const { error } = await query
      if (error) {
        setStatus(getNetworkErrorMessage(error))
        return
      }
      setStatus(editingPostId ? 'Article updated.' : 'Article added.')
      resetPostDraft()
      await refreshPosts()
    } catch (error) {
      setStatus(getNetworkErrorMessage(error))
    }
  }

  const deletePost = async (postId) => {
    if (!supabase) return
    setStatus('Deleting article...')
    try {
      const { error } = await supabase.from('posts').delete().eq('id', postId)
      if (error) {
        setStatus(getNetworkErrorMessage(error))
        return
      }
      if (editingPostId === postId) resetPostDraft()
      await refreshPosts()
      setStatus('Article deleted.')
    } catch (error) {
      setStatus(getNetworkErrorMessage(error))
    }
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
          {projects.map((project) => (
            <article className="project-card" key={project.id || project.name}>
              <div className="project-meta">
                <span>{project.project_type === 'hardware' ? 'Hardware' : (project.language || 'Project')}</span>
                {project.project_type !== 'hardware' && project.stars !== undefined && <span>{project.stars} stars</span>}
              </div>
              <h3>{project.name}</h3>
              <p>{project.description || 'A project built with curiosity and care.'}</p>
              {project.collaborators?.length > 0 && (
                <p className="collaborators">With {project.collaborators.join(', ')}</p>
              )}
              <div className="project-links">
                {(project.github_url || project.url) && (
                  <a href={project.github_url || project.url} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
                )}
                {project.drive_url && (
                  <a href={project.drive_url} target="_blank" rel="noreferrer">Google Drive <ArrowUpRight size={14} /></a>
                )}
                {!project.github_url && !project.url && !project.drive_url && project.homepage && (
                  <a href={project.homepage} target="_blank" rel="noreferrer">View project <ArrowUpRight size={14} /></a>
                )}
              </div>
              <ChevronRight className="project-arrow" size={18} />
            </article>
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
            {(content.learning_skills?.length ? content.learning_skills : defaults.learning_skills).map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
          <div className="experience">
            <BriefcaseBusiness size={20} />
            <div>
              <strong>{content.opportunity_title || defaults.opportunity_title}</strong>
              <p>{content.opportunity_text || defaults.opportunity_text}</p>
            </div>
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
                  <label>Learning skills (comma separated)<input value={(content.learning_skills || []).join(', ')} onChange={(e) => setContent({ ...content, learning_skills: e.target.value.split(',').map((skill) => skill.trim()).filter(Boolean) })} /></label>
                  <label>Opportunity title<input value={content.opportunity_title || ''} onChange={(e) => setContent({ ...content, opportunity_title: e.target.value })} /></label>
                  <label>Opportunity text<textarea value={content.opportunity_text || ''} onChange={(e) => setContent({ ...content, opportunity_text: e.target.value })} /></label>
                  <label>Accent color<input type="color" value={content.accent} onChange={(e) => setContent({ ...content, accent: e.target.value })} /></label>
                  <button type="submit">Save changes</button>
                </form>
                <div className="project-admin">
                  <div className="project-admin-heading">
                    <h3>{editingProjectId ? 'Edit project' : 'Add project'}</h3>
                    {editingProjectId && <button type="button" onClick={resetProjectDraft}>Cancel edit</button>}
                  </div>
                  <form className="admin-form" onSubmit={saveProject}>
                    <label>Name<input required value={projectDraft.name} onChange={(e) => setProjectDraft({ ...projectDraft, name: e.target.value })} /></label>
                    <label>Description<textarea value={projectDraft.description} onChange={(e) => setProjectDraft({ ...projectDraft, description: e.target.value })} /></label>
                    <label>Type
                      <select value={projectDraft.project_type} onChange={(e) => setProjectDraft({ ...projectDraft, project_type: e.target.value })}>
                        <option value="software">Software</option>
                        <option value="hardware">Hardware</option>
                      </select>
                    </label>
                    <label>Language / category<input value={projectDraft.language} onChange={(e) => setProjectDraft({ ...projectDraft, language: e.target.value })} /></label>
                    <label>GitHub repository URL<input type="url" value={projectDraft.github_url} onChange={(e) => setProjectDraft({ ...projectDraft, github_url: e.target.value })} /></label>
                    <label>Google Drive URL<input type="url" value={projectDraft.drive_url} onChange={(e) => setProjectDraft({ ...projectDraft, drive_url: e.target.value })} /></label>
                    <label>Collaborators (comma separated)<input value={projectDraft.collaborators} onChange={(e) => setProjectDraft({ ...projectDraft, collaborators: e.target.value })} placeholder="Jane Doe, John Smith" /></label>
                    <label>Homepage / other URL<input type="url" value={projectDraft.homepage} onChange={(e) => setProjectDraft({ ...projectDraft, homepage: e.target.value })} /></label>
                    <div className="project-admin-options">
                      <label>Sort order<input type="number" value={projectDraft.sort_order} onChange={(e) => setProjectDraft({ ...projectDraft, sort_order: e.target.value })} /></label>
                      <label>Stars<input type="number" value={projectDraft.stars} onChange={(e) => setProjectDraft({ ...projectDraft, stars: e.target.value })} /></label>
                      <label className="published-toggle">
                        <input type="checkbox" checked={projectDraft.published} onChange={(e) => setProjectDraft({ ...projectDraft, published: e.target.checked })} />
                        Published
                      </label>
                    </div>
                    <button type="submit">{editingProjectId ? 'Update project' : 'Add project'}</button>
                  </form>
                  {customProjects.length > 0 && (
                    <div className="project-list">
                      {customProjects.map((project) => (
                        <div className="project-list-row" key={project.id}>
                          <div>
                            <strong>{project.name}</strong>
                            <span>{project.project_type === 'hardware' ? 'Hardware' : 'Software'}</span>
                          </div>
                          <div>
                            <button type="button" onClick={() => editProject(project)}>Edit</button>
                            <button type="button" onClick={() => deleteProject(project.id)}>Delete</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="project-admin">
                  <div className="project-admin-heading">
                    <h3>{editingPostId ? 'Edit article' : 'Add article'}</h3>
                    {editingPostId && <button type="button" onClick={resetPostDraft}>Cancel edit</button>}
                  </div>
                  <form className="admin-form" onSubmit={savePost}>
                    <label>Title<input required value={postDraft.title} onChange={(e) => setPostDraft({ ...postDraft, title: e.target.value })} /></label>
                    <label>Summary<textarea value={postDraft.summary} onChange={(e) => setPostDraft({ ...postDraft, summary: e.target.value })} /></label>
                    <label>Body<textarea value={postDraft.body} onChange={(e) => setPostDraft({ ...postDraft, body: e.target.value })} /></label>
                    <label className="published-toggle">
                      <input type="checkbox" checked={postDraft.published} onChange={(e) => setPostDraft({ ...postDraft, published: e.target.checked })} />
                      Published
                    </label>
                    <button type="submit">{editingPostId ? 'Update article' : 'Add article'}</button>
                  </form>
                  {adminPosts.length > 0 && (
                    <div className="project-list">
                      {adminPosts.map((post) => (
                        <div className="project-list-row" key={post.id}>
                          <div>
                            <strong>{post.title}</strong>
                            <span>{post.published ? 'Published' : 'Draft'}</span>
                          </div>
                          <div>
                            <button type="button" onClick={() => editPost(post)}>Edit</button>
                            <button type="button" onClick={() => deletePost(post.id)}>Delete</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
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
