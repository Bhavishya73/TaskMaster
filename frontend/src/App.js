import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TaskList from './components/Tasklist';

// ─── Styles (injected via a <style> tag for portability) ─────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne+Mono&family=Syne:wght@400;600;800&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:        #0c0c0e;
    --surface:   #141416;
    --border:    #2a2a2e;
    --accent:    #e8ff47;
    --accent-dim:#b5c935;
    --text:      #f0f0f0;
    --muted:     #5a5a64;
    --danger:    #ff4f4f;
  }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'Syne', sans-serif;
    min-height: 100vh;
  }

  /* ─── Noise overlay ─── */
  .app-root::before {
    content: '';
    position: fixed; inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
    pointer-events: none;
    z-index: 0;
  }

  .app-root {
    position: relative;
    z-index: 1;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  /* ─── Header ─── */
  .app-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 40px;
    border-bottom: 1px solid var(--border);
    background: var(--surface);
    position: sticky; top: 0;
    z-index: 100;
    backdrop-filter: blur(8px);
    gap: 16px;
  }

  .header-left {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .logo-mark {
    width: 36px; height: 36px;
    background: var(--accent);
    display: grid;
    place-items: center;
    font-family: 'Syne Mono', monospace;
    font-size: 13px;
    color: #000;
    font-weight: 700;
    flex-shrink: 0;
  }

  .app-title {
    font-size: 20px;
    font-weight: 800;
    letter-spacing: -0.03em;
    color: var(--text);
    line-height: 1;
  }

  .app-tagline {
    font-family: 'Syne Mono', monospace;
    font-size: 10px;
    color: var(--muted);
    letter-spacing: 0.12em;
    text-transform: uppercase;
    margin-top: 2px;
  }

  /* ─── Status pill ─── */
  .status-pill {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 6px 12px;
    border: 1px solid var(--border);
    background: var(--bg);
    font-family: 'Syne Mono', monospace;
    font-size: 11px;
    letter-spacing: 0.08em;
    color: var(--muted);
    text-transform: uppercase;
  }

  .status-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: var(--muted);
    transition: background 0.3s;
  }

  .status-dot.online { background: var(--accent); box-shadow: 0 0 6px var(--accent); }

  /* ─── Buttons ─── */
  .btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 20px;
    border: none;
    cursor: pointer;
    font-family: 'Syne Mono', monospace;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    transition: all 0.15s ease;
    outline: none;
  }

  .btn-login {
    background: var(--accent);
    color: #000;
  }
  .btn-login:hover {
    background: #fff;
    transform: translateY(-1px);
    box-shadow: 0 4px 20px rgba(232,255,71,0.25);
  }

  .btn-logout {
    background: transparent;
    color: var(--muted);
    border: 1px solid var(--border);
  }
  .btn-logout:hover {
    color: var(--danger);
    border-color: var(--danger);
    box-shadow: 0 0 12px rgba(255,79,79,0.15);
  }

  /* ─── Loading spinner ─── */
  .btn-loading {
    opacity: 0.7;
    pointer-events: none;
  }
  .spinner {
    width: 12px; height: 12px;
    border: 2px solid transparent;
    border-top-color: #000;
    border-radius: 50%;
    animation: spin 0.6s linear infinite;
    display: inline-block;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* ─── Main content ─── */
  .app-main {
    flex: 1;
    padding: 48px 40px;
    max-width: 1100px;
    width: 100%;
    margin: 0 auto;
    animation: fadeUp 0.35s ease forwards;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ─── Idle / gate screen ─── */
  .gate-screen {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    flex: 1;
    gap: 24px;
    padding: 80px 20px;
    text-align: center;
    animation: fadeUp 0.4s ease forwards;
  }

  .gate-grid {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 2px;
    opacity: 0.07;
    margin-bottom: 8px;
  }

  .gate-cell {
    width: 40px; height: 40px;
    border: 1px solid var(--text);
  }

  .gate-heading {
    font-size: clamp(32px, 5vw, 56px);
    font-weight: 800;
    letter-spacing: -0.04em;
    line-height: 1;
  }

  .gate-heading span {
    color: var(--accent);
  }

  .gate-sub {
    font-family: 'Syne Mono', monospace;
    font-size: 13px;
    color: var(--muted);
    letter-spacing: 0.06em;
    max-width: 340px;
    line-height: 1.7;
  }

  /* ─── Corner decoration ─── */
  .corner-tl, .corner-br {
    position: fixed;
    width: 80px; height: 80px;
    pointer-events: none;
    opacity: 0.15;
  }
  .corner-tl {
    top: 0; left: 0;
    border-top: 1px solid var(--accent);
    border-left: 1px solid var(--accent);
  }
  .corner-br {
    bottom: 0; right: 0;
    border-bottom: 1px solid var(--accent);
    border-right: 1px solid var(--accent);
  }

  /* ─── Footer ─── */
  .app-footer {
    padding: 12px 40px;
    border-top: 1px solid var(--border);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .footer-text {
    font-family: 'Syne Mono', monospace;
    font-size: 10px;
    color: var(--muted);
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .footer-ver {
    font-family: 'Syne Mono', monospace;
    font-size: 10px;
    color: var(--border);
    letter-spacing: 0.08em;
  }

  /* ─── Error toast ─── */
  .toast {
    position: fixed;
    bottom: 24px; left: 50%;
    transform: translateX(-50%) translateY(80px);
    background: var(--danger);
    color: #fff;
    padding: 10px 20px;
    font-family: 'Syne Mono', monospace;
    font-size: 12px;
    letter-spacing: 0.08em;
    opacity: 0;
    transition: all 0.3s ease;
    pointer-events: none;
    z-index: 999;
  }
  .toast.show {
    transform: translateX(-50%) translateY(0);
    opacity: 1;
  }
`;

// ─── App Component ────────────────────────────────────────────────────────────
function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem('token'));
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const showToast = () => {
    setToast(true);
    setTimeout(() => setToast(false), 3000);
  };

  const login = async () => {
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/login', {
        username: 'admin',
        password: 'password',
      });
      const newToken = res.data.token;
      localStorage.setItem('token', newToken);
      setToken(newToken);
      setLoggedIn(true);
    } catch {
      showToast();
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setLoggedIn(false);
  };

  const timeStr = time.toLocaleTimeString('en-GB', { hour12: false });
  const dateStr = time.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase();

  return (
    <>
      <style>{styles}</style>

      {/* Corner decorations */}
      <div className="corner-tl" />
      <div className="corner-br" />

      <div className="app-root">
        {/* ── Header ── */}
        <header className="app-header">
          <div className="header-left">
            <div className="logo-mark">TM</div>
            <div>
              <div className="app-title">TaskMaster</div>
              <div className="app-tagline">Operations Console</div>
            </div>
          </div>

          <div className="header-left" style={{ gap: 12 }}>
            <div className="status-pill">
              <span className={`status-dot ${loggedIn ? 'online' : ''}`} />
              {loggedIn ? 'Active Session' : 'No Session'}
            </div>

            <div className="status-pill" style={{ gap: 10 }}>
              <span style={{ fontFamily: 'Syne Mono, monospace', fontSize: 11, letterSpacing: '0.08em' }}>
                {timeStr}
              </span>
            </div>

            {loggedIn ? (
              <button className="btn btn-logout" onClick={logout}>
                ╳ &nbsp;Sign Out
              </button>
            ) : (
              <button
                className={`btn btn-login ${loading ? 'btn-loading' : ''}`}
                onClick={login}
                disabled={loading}
              >
                {loading ? <><span className="spinner" /> Authenticating…</> : '→ Sign In'}
              </button>
            )}
          </div>
        </header>

        {/* ── Main ── */}
        {loggedIn ? (
          <main className="app-main">
            <TaskList token={token} />
          </main>
        ) : (
          <div className="gate-screen">
            <div className="gate-grid">
              {Array.from({ length: 18 }).map((_, i) => <div key={i} className="gate-cell" />)}
            </div>
            <h2 className="gate-heading">
              Get things<br /><span>done.</span>
            </h2>
            <p className="gate-sub">
              Sign in to access your command center.<br />
              Track, manage, and conquer your tasks.
            </p>
            <button
              className={`btn btn-login ${loading ? 'btn-loading' : ''}`}
              onClick={login}
              disabled={loading}
              style={{ marginTop: 8, padding: '14px 32px', fontSize: 13 }}
            >
              {loading ? <><span className="spinner" /> Authenticating…</> : '→ Enter Console'}
            </button>
            <span style={{ fontFamily: 'Syne Mono, monospace', fontSize: 10, color: 'var(--muted)', letterSpacing: '0.1em' }}>
              CREDENTIALS: admin / password
            </span>
          </div>
        )}

        {/* ── Footer ── */}
        <footer className="app-footer">
          <span className="footer-text">{dateStr} · TaskMaster Console</span>
          <span className="footer-ver">v1.0.0</span>
        </footer>
      </div>

      {/* ── Error toast ── */}
      <div className={`toast ${toast ? 'show' : ''}`}>
        ✕ &nbsp; Authentication failed — check credentials
      </div>
    </>
  );
}

export default App;