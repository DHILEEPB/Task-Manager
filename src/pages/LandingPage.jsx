import { useNavigate } from 'react-router-dom';

const FEATURES = [
  {
    id: 'realtime',
    icon: '⚡',
    title: 'Real-Time Updates',
    desc: 'Every change you make to your tasks is reflected instantly — no page refresh needed. Your UI always stays in sync.',
    color: '#fbbf24',
  },
  {
    id: 'persistence',
    icon: '🔒',
    title: 'Database Persistence',
    desc: 'Tasks are saved to a real backend database. They survive page reloads, browser clears, and even device restarts.',
    color: '#34d399',
  },
  {
    id: 'priority',
    icon: '🎯',
    title: 'Priority Tagging',
    desc: 'Mark each task as Low, Medium, or High priority. Instantly sort your list by what matters most right now.',
    color: '#f87171',
  },
  {
    id: 'duedate',
    icon: '📅',
    title: 'Due Dates & Reminders',
    desc: 'Set due dates on each task. Tasks automatically show "Due Today", "Overdue", or the upcoming date label.',
    color: '#818cf8',
  },
  {
    id: 'search',
    icon: '🔍',
    title: 'Smart Search & Sort',
    desc: 'Find any task in milliseconds using the live search bar. Sort by priority, date, name, or due date.',
    color: '#5e9df5',
  },
  {
    id: 'editing',
    icon: '✏️',
    title: 'Inline Editing',
    desc: 'Double-click any task to edit it directly without opening a new page. Changes are saved to the database instantly.',
    color: '#a78bfa',
  },
];

const STEPS = [
  { number: '01', title: 'Add Your Task', desc: 'Type your task, choose a priority level (Low/Medium/High), and optionally set a due date.' },
  { number: '02', title: 'Organize & Sort', desc: 'Use smart filters, live search, and sort options to see exactly what you need right now.' },
  { number: '03', title: 'Track & Complete', desc: 'Check tasks off as you go. Watch your progress bar fill up — celebrate when you hit 100%!' },
];

const STATS = [
  { value: '100%', label: 'Data Persisted', icon: '🔒' },
  { value: 'Zero', label: 'Setup Required', icon: '⚡' },
  { value: '6+', label: 'Pro Features', icon: '🚀' },
  { value: '∞', label: 'Tasks Supported', icon: '📋' },
];

export default function LandingPage() {
  const navigate = useNavigate();

  function goToApp(feature) {
    navigate(`/app${feature ? `?highlight=${feature}` : ''}`);
  }

  return (
    <div className="landing-root">
      {/* Decorative orbs */}
      <div className="orb orb-1" aria-hidden="true" />
      <div className="orb orb-2" aria-hidden="true" />
      <div className="orb orb-3" aria-hidden="true" />

      {/* ─── NAVBAR ─── */}
      <nav className="landing-nav" role="navigation" aria-label="Main navigation">
        <div className="nav-inner">
          <div className="nav-logo" onClick={() => navigate('/')} role="button" tabIndex={0}>
            <div className="nav-logo-icon">✅</div>
            <span className="nav-logo-text">TaskFlow</span>
          </div>
          <div className="nav-links">
            <a href="#features" className="nav-link">Features</a>
            <a href="#how-it-works" className="nav-link">How It Works</a>
            <a href="#stats" className="nav-link">Why Us</a>
          </div>
          <button
            id="nav-launch-btn"
            className="nav-cta"
            onClick={() => goToApp()}
          >
            Launch App →
          </button>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <section className="hero-section" aria-label="Hero">
        <div className="hero-inner">
          <div className="hero-badge">
            <div className="badge-dot" />
            Now with Database Backend — Production Ready
          </div>

          <h1 className="hero-title">
            The Smarter Way<br />
            <span className="hero-title-accent">to Manage Tasks</span>
          </h1>

          <p className="hero-subtitle">
            TaskFlow is a beautiful, powerful task manager that saves your data to a real database.
            Prioritize work, track deadlines, and get more done — every single day.
          </p>

          <div className="hero-cta-row">
            <button
              id="hero-cta-primary"
              className="btn-hero-primary"
              onClick={() => goToApp()}
            >
              🚀 Get Started Free
            </button>
            <a href="#features" className="btn-hero-secondary">
              See All Features ↓
            </a>
          </div>

          <div className="hero-social-proof">
            <div className="sp-avatars">
              {['👨‍💻','👩‍💼','🧑‍🎨','👩‍🔬','👨‍🏫'].map((e, i) => (
                <span key={i} className="sp-avatar">{e}</span>
              ))}
            </div>
            <span className="sp-text">Loved by <strong>1,000+</strong> productivity-focused users</span>
          </div>

          {/* Product Preview Card */}
          <div className="hero-preview" aria-label="App preview">
            <div className="preview-bar">
              <span className="pbar-dot red" /><span className="pbar-dot yellow" /><span className="pbar-dot green" />
              <span className="pbar-url">localhost:5173/app</span>
            </div>
            <div className="preview-body">
              <div className="preview-stat-row">
                <div className="preview-stat"><span className="ps-num purple">8</span><span className="ps-lbl">Total</span></div>
                <div className="preview-stat"><span className="ps-num green">5</span><span className="ps-lbl">Done</span></div>
                <div className="preview-stat"><span className="ps-num yellow">3</span><span className="ps-lbl">Pending</span></div>
              </div>
              <div className="preview-progress">
                <div className="preview-progress-fill" style={{ width: '62%' }} />
              </div>
              <div className="preview-tasks">
                {[
                  { text: 'Design new dashboard UI', p: 'high', done: true },
                  { text: 'Review pull requests', p: 'medium', done: true },
                  { text: 'Write unit tests', p: 'high', done: false },
                  { text: 'Update documentation', p: 'low', done: false },
                ].map((t, i) => (
                  <div key={i} className={`preview-task${t.done ? ' done' : ''}`}>
                    <span className="preview-check">{t.done ? '✓' : ''}</span>
                    <span className="preview-task-text">{t.text}</span>
                    <span className={`preview-tag ${t.p}`}>{t.p}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FEATURES ─── */}
      <section id="features" className="features-section" aria-label="Features">
        <div className="section-inner">
          <div className="section-header">
            <div className="section-badge">✨ Features</div>
            <h2 className="section-title">Everything You Need to Stay Productive</h2>
            <p className="section-sub">Click any feature to see it live in the app</p>
          </div>

          <div className="features-grid">
            {FEATURES.map(f => (
              <button
                key={f.id}
                id={`feature-card-${f.id}`}
                className="feature-card"
                onClick={() => goToApp(f.id)}
                aria-label={`${f.title} — click to open the app`}
              >
                <div className="feature-icon-wrap" style={{ '--fc': f.color }}>
                  <span className="feature-icon">{f.icon}</span>
                </div>
                <h3 className="feature-card-title">{f.title}</h3>
                <p className="feature-card-desc">{f.desc}</p>
                <span className="feature-card-link" aria-hidden="true">
                  Try it now →
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section id="how-it-works" className="how-section" aria-label="How it works">
        <div className="section-inner">
          <div className="section-header">
            <div className="section-badge">🗺️ How It Works</div>
            <h2 className="section-title">Simple. Powerful. Beautiful.</h2>
            <p className="section-sub">Start organizing in under 60 seconds</p>
          </div>
          <div className="steps-row">
            {STEPS.map((s, i) => (
              <div key={i} className="step-card">
                <div className="step-number">{s.number}</div>
                <h3 className="step-title">{s.title}</h3>
                <p className="step-desc">{s.desc}</p>
                {i < STEPS.length - 1 && <div className="step-connector" aria-hidden="true">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── STATS ─── */}
      <section id="stats" className="stats-section" aria-label="Stats">
        <div className="section-inner">
          <div className="stats-cards-row">
            {STATS.map((s, i) => (
              <div key={i} className="stats-card">
                <div className="stats-card-icon">{s.icon}</div>
                <div className="stats-card-value">{s.value}</div>
                <div className="stats-card-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA ─── */}
      <section className="final-cta-section" aria-label="Call to action">
        <div className="section-inner">
          <div className="final-cta-card">
            <div className="fcc-glow" aria-hidden="true" />
            <h2 className="fcc-title">Ready to Get Organized?</h2>
            <p className="fcc-sub">
              Start managing your tasks with TaskFlow right now. Free, fast, and no signup needed.
            </p>
            <button
              id="final-cta-btn"
              className="btn-hero-primary large"
              onClick={() => goToApp()}
            >
              🚀 Launch TaskFlow App
            </button>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="landing-footer" role="contentinfo">
        <div className="footer-inner">
          <div className="footer-logo">
            <div className="nav-logo-icon small">✅</div>
            <span className="footer-brand">TaskFlow</span>
          </div>
          <div className="footer-links">
            <button className="footer-link" onClick={() => goToApp()}>Launch App</button>
            <a href="#features" className="footer-link">Features</a>
            <a href="#how-it-works" className="footer-link">How It Works</a>
          </div>
          <p className="footer-copy">
            © 2026 TaskFlow. Built with ♥ using React + Express. Your data, your device.
          </p>
        </div>
      </footer>
    </div>
  );
}
