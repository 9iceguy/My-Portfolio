import { useEffect, useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Clipboard,
  GitBranch,
  Mail,
  Menu,
  RefreshCw,
  Search,
  Settings,
  Terminal,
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
  accent: '#27e5ff',
  nav: ['About', 'Projects', 'Activity', 'Stack', 'Articles', 'Learning'],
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
  preview_image: '',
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

const fetchGithubActivity = async () => {
  const pages = await Promise.all([1, 2, 3].map(async (page) => {
    const response = await fetch(`https://api.github.com/users/9iceguy/events?per_page=100&page=${page}`)
    if (!response.ok) throw new Error(`GitHub activity could not be loaded (${response.status}).`)
    return response.json()
  }))
  const events = pages.flat().filter((event) => event.created_at)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const firstDay = new Date(today)
  firstDay.setDate(firstDay.getDate() - 83)
  const counts = new Map()

  events.forEach((event) => {
    const date = new Date(event.created_at)
    date.setHours(0, 0, 0, 0)
    if (date >= firstDay && date <= today) {
      const key = date.toLocaleDateString('en-CA')
      counts.set(key, (counts.get(key) || 0) + 1)
    }
  })

  return Array.from({ length: 84 }, (_, index) => {
    const date = new Date(firstDay)
    date.setDate(firstDay.getDate() + index)
    const key = date.toLocaleDateString('en-CA')
    return { date: key, count: counts.get(key) || 0 }
  })
}

const stackGroups = [
  { title: 'Languages & frameworks', tools: ['JavaScript', 'TypeScript', 'React', 'Python', 'Node.js'] },
  { title: 'Backend & data', tools: ['Supabase', 'SQLite', 'Express.js', 'REST APIs'] },
  { title: 'Engineering workflow', tools: ['Git & GitHub', 'Vite', 'Systems thinking'] },
]

function App() {
  const [content, setContent] = useState(defaults)
  const [githubProjects, setGithubProjects] = useState([])
  const [activity, setActivity] = useState([])
  const [activityLoading, setActivityLoading] = useState(true)
  const [activityError, setActivityError] = useState('')
  const [customProjects, setCustomProjects] = useState([])
  const [posts, setPosts] = useState([])
  const [adminPosts, setAdminPosts] = useState([])
  const [session, setSession] = useState(null)
  const [adminOpen, setAdminOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [failedPreviewImages, setFailedPreviewImages] = useState([])
  const [login, setLogin] = useState({ email: '', password: '' })
  const [message, setMessage] = useState({ name: '', email: '', body: '' })
  const [messageSending, setMessageSending] = useState(false)
  const [contactFeedback, setContactFeedback] = useState({ message: '', kind: '' })
  const [status, setStatus] = useState('')
  const [projectDraft, setProjectDraft] = useState(emptyProject)
  const [editingProjectId, setEditingProjectId] = useState(null)
  const [postDraft, setPostDraft] = useState(emptyPost)
  const [editingPostId, setEditingPostId] = useState(null)

  useEffect(() => {
    fetchGithubActivity()
      .then(setActivity)
      .catch((error) => setActivityError(error.message || 'GitHub activity could not be loaded.'))
      .finally(() => setActivityLoading(false))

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
            homepage: repo.homepage || '',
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
    if (!selectedProject) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [selectedProject])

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
    setContactFeedback({ message: '', kind: '' })
    if (!supabase) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${message.name}`)
      const body = encodeURIComponent(`Name: ${message.name}\nEmail: ${message.email}\n\n${message.body}`)
      window.location.href = `mailto:${content.email}?subject=${subject}&body=${body}`
      setContactFeedback({
        message: 'Your email app should open with your message ready to send. If it does not, use the email link.',
        kind: 'pending',
      })
      return
    }
    setMessageSending(true)
    setContactFeedback({ message: 'Sending your message...', kind: 'pending' })
    try {
      const { error } = await supabase.from('messages').insert(message)
      if (error) {
        setContactFeedback({ message: `Could not send your message: ${getNetworkErrorMessage(error)}`, kind: 'error' })
        return
      }
      setMessage({ name: '', email: '', body: '' })
      setContactFeedback({ message: 'Message sent successfully. Thank you!', kind: 'success' })
    } catch (error) {
      setContactFeedback({ message: `Could not send your message: ${getNetworkErrorMessage(error)}`, kind: 'error' })
    } finally {
      setMessageSending(false)
    }
  }

  const signOut = async () => {
    await supabase?.auth.signOut()
  }

  const syncActivity = async () => {
    setActivityLoading(true)
    setActivityError('')
    try {
      setActivity(await fetchGithubActivity())
    } catch (error) {
      setActivityError(error.message || 'GitHub activity could not be loaded.')
    } finally {
      setActivityLoading(false)
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 1800)
    } catch {
      setStatus('Could not copy the email address. Use the email link instead.')
    }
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
      preview_image: project.preview_image || '',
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

    const { preview_image, ...projectFields } = projectDraft
    const payload = {
      ...projectFields,
      ...(preview_image.trim() ? { preview_image: preview_image.trim() } : {}),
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
  const navigation = [...(content.nav || defaults.nav)]
  const requiredNavigation = ['Activity', 'Stack']
  requiredNavigation.forEach((item) => {
    if (!navigation.some((navItem) => navItem.toLowerCase() === item.toLowerCase())) navigation.push(item)
  })

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Home">
          <span>{content.name.split(' ')[0]}</span>Folio
        </a>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          {navigation.map((item) => (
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
          <div className="terminal-prompt"><Terminal size={14} /><span>daniel@dev-workstation:~</span><strong>$</strong><i aria-hidden="true">_</i></div>
          <p className="eyebrow">Hello! I'm a</p>
          <h1>{content.title}</h1>
          <p className="role">{content.subtitle}</p>
          <div className="hero-actions">
            <a href="#projects">Explore projects <ArrowUpRight size={15} /></a>
            <a href="#activity">View activity <ArrowUpRight size={15} /></a>
          </div>
        </div>
        <article className="profile-card" id="about" aria-labelledby="about-heading">
          <div className="portrait">
            <img
              src="https://avatars.githubusercontent.com/u/113145746?v=4"
              alt={content.name}
            />
          </div>
          <div className="profile-copy">
            <p className="card-label">Get to know me</p>
            <h2 className="profile-heading" id="about-heading">About me</h2>
            <p className="profile-bio">{content.bio}</p>
            <div className="profile-links">
              <a href={content.github} target="_blank" rel="noreferrer" aria-label="GitHub">GH</a>
              {content.linkedin && <a href={content.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>}
              <a href={`mailto:${content.email}`} aria-label="Email"><Mail size={18} /></a>
            </div>
          </div>
        </article>
      </section>

      <section className="activity-section" id="activity">
        <div className="activity-heading">
          <div>
            <p className="eyebrow">Open source</p>
            <h2><GitBranch size={24} /> GitHub activity</h2>
            <p>Recent public activity from my GitHub profile.</p>
          </div>
          <button className="sync-button" type="button" onClick={syncActivity} disabled={activityLoading}>
            <RefreshCw size={15} className={activityLoading ? 'spinning' : ''} />
            {activityLoading ? 'Syncing' : 'Sync'}
          </button>
        </div>
        {activityError ? (
          <div className="activity-error" role="status">
            <span>{activityError}</span>
            <button type="button" onClick={syncActivity}>Try again</button>
          </div>
        ) : (
          <div className="activity-chart" aria-label="Public GitHub activity in the last twelve weeks">
            <div className="activity-days" aria-hidden="true">
              <span>Mon</span><span>Wed</span><span>Fri</span>
            </div>
            <div className="activity-grid">
              {activity.map(({ date, count }) => {
                const level = count === 0 ? 0 : count === 1 ? 1 : count <= 3 ? 2 : count <= 6 ? 3 : 4
                return <span key={date} className="activity-cell" data-level={level} title={`${count} public ${count === 1 ? 'event' : 'events'} on ${date}`} />
              })}
            </div>
            <div className="activity-legend">
              <a href={content.github} target="_blank" rel="noreferrer">View GitHub profile <ArrowUpRight size={14} /></a>
              <span>Less <i data-level="0" /><i data-level="1" /><i data-level="2" /><i data-level="3" /><i data-level="4" /> More</span>
            </div>
          </div>
        )}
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
          {projects.map((project, index) => (
            <article className="project-card" key={project.id || project.name}>
              {project.preview_image && !failedPreviewImages.includes(project.preview_image) && (
                <div className="project-preview">
                  <img
                    src={project.preview_image}
                    alt={`${project.name} website preview`}
                    loading="lazy"
                    onError={() => setFailedPreviewImages((failed) => (
                      failed.includes(project.preview_image) ? failed : [...failed, project.preview_image]
                    ))}
                  />
                  <span>Website preview</span>
                </div>
              )}
              <div className="project-meta">
                <span>{project.project_type === 'hardware' ? 'Hardware' : (project.language || 'Project')}</span>
                <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <h3>{project.name}</h3>
              <p>{project.description || 'A project built with curiosity and care.'}</p>
              {project.collaborators?.length > 0 && (
                <p className="collaborators">With {project.collaborators.join(', ')}</p>
              )}
              <button className="project-details-button" type="button" onClick={() => setSelectedProject(project)}>
                Analyze project <ArrowUpRight size={14} />
              </button>
              <div className="project-links">
                {(project.github_url || project.url) && (
                  <a href={project.github_url || project.url} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
                )}
                {project.drive_url && (
                  <a href={project.drive_url} target="_blank" rel="noreferrer">Google Drive <ArrowUpRight size={14} /></a>
                )}
                {project.homepage && (
                  <a href={project.homepage} target="_blank" rel="noreferrer">Live site <ArrowUpRight size={14} /></a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="stack-section" id="stack">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Tools & technologies</p>
            <h2>Technical stack</h2>
          </div>
          <Terminal size={24} />
        </div>
        <div className="stack-grid">
          {stackGroups.map((group) => (
            <article className="stack-card" key={group.title}>
              <h3>{group.title}</h3>
              <div className="stack-tags">
                {group.tools.map((tool) => <span key={tool}>{tool}</span>)}
              </div>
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
          <p className="contact-intro">Have a question, an idea, or a project in mind? Send me a note and I’ll get back to you.</p>
          <div className="footer-contact">
            <a href={`mailto:${content.email}`}>{content.email}</a>
            <button type="button" onClick={copyEmail} aria-label="Copy email address">
              {copiedEmail ? <Check size={15} /> : <Clipboard size={15} />}
              {copiedEmail ? 'Copied' : 'Copy email'}
            </button>
          </div>
        </div>
        <form className="contact-form" onSubmit={sendMessage}>
          <div className="contact-form-heading">
            <h3>Send a message</h3>
            <p>I usually reply within a few days.</p>
          </div>
          <label className="contact-field">
            Your name
            <input required autoComplete="name" value={message.name} onChange={(e) => setMessage({ ...message, name: e.target.value })} placeholder="Jane Smith" />
          </label>
          <label className="contact-field">
            Email address
            <input required type="email" autoComplete="email" value={message.email} onChange={(e) => setMessage({ ...message, email: e.target.value })} placeholder="jane@example.com" />
          </label>
          <label className="contact-field contact-message-field">
            Message
            <textarea required value={message.body} onChange={(e) => setMessage({ ...message, body: e.target.value })} placeholder="Tell me a little about what you have in mind..." />
          </label>
          <button type="submit" disabled={messageSending}>
            {messageSending ? 'Sending...' : 'Send message'}
            {messageSending ? <span className="button-spinner" aria-hidden="true" /> : <ArrowUpRight size={16} />}
          </button>
          {contactFeedback.message && (
            <p className={`contact-feedback ${contactFeedback.kind}`} role="status" aria-live="polite">
              {contactFeedback.message}
            </p>
          )}
        </form>
      </footer>
      {status && <div className="toast">{status}</div>}

      {selectedProject && (
        <div className="project-modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setSelectedProject(null)}>
          <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
            <button className="icon-button project-modal-close" type="button" onClick={() => setSelectedProject(null)} aria-label="Close project details">
              <X size={18} />
            </button>
            <p className="eyebrow">{selectedProject.project_type === 'hardware' ? 'Hardware project' : 'Project deep dive'}</p>
            <h2 id="project-modal-title">{selectedProject.name}</h2>
            <p className="project-modal-description">{selectedProject.description || 'A project built with curiosity and care.'}</p>
            <div className="project-modal-meta">
              <span>{selectedProject.language || 'Project'}</span>
              {selectedProject.stars !== undefined && <span>{selectedProject.stars} GitHub stars</span>}
              {selectedProject.collaborators?.length > 0 && <span>With {selectedProject.collaborators.join(', ')}</span>}
            </div>
            <div className="project-modal-links">
              {(selectedProject.github_url || selectedProject.url) && (
                <a href={selectedProject.github_url || selectedProject.url} target="_blank" rel="noreferrer">Open repository <ArrowUpRight size={15} /></a>
              )}
              {selectedProject.homepage && (
                <a href={selectedProject.homepage} target="_blank" rel="noreferrer">Visit project <ArrowUpRight size={15} /></a>
              )}
              {selectedProject.drive_url && (
                <a href={selectedProject.drive_url} target="_blank" rel="noreferrer">Project files <ArrowUpRight size={15} /></a>
              )}
            </div>
          </section>
        </div>
      )}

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
                    <label>Website screenshot URL<input type="url" value={projectDraft.preview_image} onChange={(e) => setProjectDraft({ ...projectDraft, preview_image: e.target.value })} placeholder="https://example.com/preview.jpg" /></label>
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
