import { useEffect, useState } from 'react'

const API_BASE_URL = 'http://127.0.0.1:8000/api'
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const todayName = new Date().toLocaleDateString('en-US', { weekday: 'long' })

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&family=DM+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0f1117;
    --surface: #161b27;
    --surface2: #1e2535;
    --border: rgba(255,255,255,0.07);
    --border-hover: rgba(255,255,255,0.14);
    --text: #e8eaf0;
    --text-muted: #6b7280;
    --text-dim: #9ca3af;
    --accent: #6366f1;
    --accent-soft: rgba(99,102,241,0.15);
    --accent-glow: rgba(99,102,241,0.3);
    --green: #10b981;
    --green-soft: rgba(16,185,129,0.12);
    --red: #ef4444;
    --red-soft: rgba(239,68,68,0.1);
    --yellow: #f59e0b;
    --radius: 12px;
    --radius-sm: 8px;
    --radius-lg: 16px;
    --font: 'DM Sans', sans-serif;
    --mono: 'DM Mono', monospace;
    --shadow: 0 1px 3px rgba(0,0,0,0.4), 0 4px 16px rgba(0,0,0,0.3);
    --shadow-accent: 0 0 0 1px var(--accent-glow), 0 4px 24px rgba(99,102,241,0.15);
  }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--font);
    font-size: 15px;
    line-height: 1.6;
    min-height: 100vh;
  }

  /* Layout */
  .app-root {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 40px 16px 80px;
  }

  .page-width {
    width: 100%;
    max-width: 860px;
  }

  /* Auth Page */
  .auth-wrap {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    background: var(--bg);
    position: relative;
    overflow: hidden;
  }

  .auth-wrap::before {
    content: '';
    position: absolute;
    top: -200px; left: 50%; transform: translateX(-50%);
    width: 700px; height: 700px;
    background: radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 65%);
    pointer-events: none;
  }

  .auth-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 40px;
    width: 100%;
    max-width: 420px;
    box-shadow: var(--shadow);
    position: relative;
    animation: fadeUp 0.4s ease both;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .auth-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 28px;
  }

  .auth-logo-icon {
    width: 36px; height: 36px;
    background: var(--accent);
    border-radius: var(--radius-sm);
    display: flex; align-items: center; justify-content: center;
    font-size: 18px;
  }

  .auth-logo span {
    font-weight: 600;
    font-size: 17px;
    letter-spacing: -0.3px;
    color: var(--text);
  }

  .auth-title {
    font-size: 22px;
    font-weight: 600;
    letter-spacing: -0.4px;
    color: var(--text);
    margin-bottom: 4px;
  }

  .auth-subtitle {
    font-size: 14px;
    color: var(--text-muted);
    margin-bottom: 28px;
  }

  .auth-subtitle a, .auth-subtitle button {
    color: var(--accent);
    background: none;
    border: none;
    font: inherit;
    cursor: pointer;
    padding: 0;
    text-decoration: none;
    font-weight: 500;
  }

  .auth-subtitle button:hover { text-decoration: underline; }

  .field {
    margin-bottom: 16px;
  }

  .field label {
    display: block;
    font-size: 13px;
    font-weight: 500;
    color: var(--text-dim);
    margin-bottom: 6px;
    letter-spacing: 0.1px;
  }

  .field input[type="text"],
  .field input[type="email"],
  .field input[type="password"],
  .field input[type="time"],
  input[type="text"],
  input[type="email"],
  input[type="password"],
  input[type="time"],
  select, textarea {
    width: 100%;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    color: var(--text);
    font-family: var(--font);
    font-size: 14px;
    padding: 10px 14px;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
    -webkit-appearance: none;
  }

  input:focus, select:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px var(--accent-soft);
  }

  input::placeholder { color: var(--text-muted); }

  select {
    cursor: pointer;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236b7280' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 12px center;
    padding-right: 36px;
  }

  select option { background: var(--surface2); }

  .checkbox-row {
    display: flex;
    align-items: center;
    gap: 9px;
    margin-bottom: 14px;
  }

  .checkbox-row input[type="checkbox"] {
    width: 16px; height: 16px;
    accent-color: var(--accent);
    cursor: pointer;
    flex-shrink: 0;
  }

  .checkbox-row label {
    font-size: 13.5px;
    color: var(--text-dim);
    cursor: pointer;
  }

  .inline-link { color: var(--accent); }

  .btn-primary {
    width: 100%;
    background: var(--accent);
    color: #fff;
    border: none;
    border-radius: var(--radius-sm);
    font-family: var(--font);
    font-size: 14.5px;
    font-weight: 600;
    padding: 11px 20px;
    cursor: pointer;
    transition: opacity 0.2s, transform 0.15s;
    letter-spacing: 0.1px;
    margin-top: 4px;
  }

  .btn-primary:hover { opacity: 0.88; transform: translateY(-1px); }
  .btn-primary:active { transform: translateY(0); }

  .toast {
    margin-top: 14px;
    padding: 10px 14px;
    border-radius: var(--radius-sm);
    font-size: 13.5px;
    background: var(--surface2);
    border: 1px solid var(--border);
    color: var(--text-dim);
  }

  .toast.error { background: var(--red-soft); border-color: rgba(239,68,68,0.2); color: #fca5a5; }
  .toast.success { background: var(--green-soft); border-color: rgba(16,185,129,0.2); color: #6ee7b7; }

  /* Dashboard Header */
  .topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 28px;
    padding-bottom: 20px;
    border-bottom: 1px solid var(--border);
    animation: fadeUp 0.3s ease both;
  }

  .topbar-left {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .topbar-logo {
    width: 34px; height: 34px;
    background: var(--accent);
    border-radius: var(--radius-sm);
    display: flex; align-items: center; justify-content: center;
    font-size: 17px;
  }

  .topbar-title {
    font-size: 16px;
    font-weight: 600;
    letter-spacing: -0.3px;
  }

  .topbar-right {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .user-badge {
    display: flex;
    align-items: center;
    gap: 8px;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 99px;
    padding: 5px 12px 5px 6px;
    font-size: 13px;
  }

  .user-avatar {
    width: 26px; height: 26px;
    background: var(--accent-soft);
    border: 1px solid var(--accent-glow);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 11px;
    font-weight: 600;
    color: var(--accent);
    text-transform: uppercase;
  }

  .user-name { font-weight: 500; color: var(--text-dim); }

  .role-pill {
    background: var(--accent-soft);
    color: var(--accent);
    border-radius: 99px;
    font-size: 11px;
    font-weight: 600;
    padding: 2px 8px;
    letter-spacing: 0.3px;
    text-transform: uppercase;
  }

  .btn-ghost {
    background: var(--surface2);
    border: 1px solid var(--border);
    color: var(--text-dim);
    border-radius: var(--radius-sm);
    font-family: var(--font);
    font-size: 13px;
    font-weight: 500;
    padding: 7px 14px;
    cursor: pointer;
    transition: border-color 0.2s, color 0.2s;
  }

  .btn-ghost:hover { border-color: var(--border-hover); color: var(--text); }

  /* Stats */
  .stats-row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
    margin-bottom: 20px;
    animation: fadeUp 0.35s ease both;
    animation-delay: 0.05s;
  }

  .stat-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 18px 20px;
    transition: border-color 0.2s;
  }

  .stat-card:hover { border-color: var(--border-hover); }

  .stat-label {
    font-size: 12px;
    font-weight: 500;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.6px;
    margin-bottom: 6px;
  }

  .stat-value {
    font-size: 28px;
    font-weight: 600;
    letter-spacing: -1px;
    color: var(--text);
    line-height: 1;
  }

  /* Add Class Form */
  .section-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 22px 24px;
    margin-bottom: 16px;
    animation: fadeUp 0.4s ease both;
    animation-delay: 0.1s;
  }

  .section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 18px;
  }

  .section-title {
    font-size: 14px;
    font-weight: 600;
    color: var(--text);
    letter-spacing: -0.1px;
  }

  .form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }

  .form-grid .span-2 { grid-column: span 2; }

  .add-btn {
    grid-column: span 2;
    background: var(--accent);
    color: #fff;
    border: none;
    border-radius: var(--radius-sm);
    font-family: var(--font);
    font-size: 14px;
    font-weight: 600;
    padding: 10px 20px;
    cursor: pointer;
    transition: opacity 0.2s, transform 0.15s;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
  }

  .add-btn:hover { opacity: 0.88; transform: translateY(-1px); }
  .add-btn:active { transform: translateY(0); }

  /* Table */
  .table-wrap {
    overflow-x: auto;
    margin: 0 -4px;
    padding: 0 4px;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13.5px;
  }

  thead tr {
    border-bottom: 1px solid var(--border);
  }

  th {
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.7px;
    color: var(--text-muted);
    padding: 0 12px 12px;
    text-align: left;
    white-space: nowrap;
  }

  td {
    padding: 12px;
    color: var(--text-dim);
    border-bottom: 1px solid var(--border);
    vertical-align: middle;
  }

  tbody tr:last-child td { border-bottom: none; }

  tbody tr {
    transition: background 0.15s;
  }

  tbody tr:hover { background: rgba(255,255,255,0.02); }

  .course-name {
    color: var(--text);
    font-weight: 500;
  }

  .time-tag {
    font-family: var(--mono);
    font-size: 12px;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 3px 8px;
    white-space: nowrap;
    color: var(--text-dim);
  }

  .day-badge {
    font-size: 11.5px;
    font-weight: 500;
    padding: 3px 9px;
    border-radius: 99px;
    background: var(--accent-soft);
    color: var(--accent);
    white-space: nowrap;
  }

  .day-badge.today {
    background: var(--green-soft);
    color: var(--green);
  }

  .btn-delete {
    background: none;
    border: 1px solid transparent;
    color: var(--text-muted);
    border-radius: var(--radius-sm);
    font-family: var(--font);
    font-size: 12px;
    padding: 5px 10px;
    cursor: pointer;
    transition: background 0.15s, color 0.15s, border-color 0.15s;
  }

  .btn-delete:hover {
    background: var(--red-soft);
    color: var(--red);
    border-color: rgba(239,68,68,0.2);
  }

  .empty-state {
    text-align: center;
    padding: 48px 24px;
    color: var(--text-muted);
  }

  .empty-state p { font-size: 14px; }

  @media (max-width: 600px) {
    .stats-row { grid-template-columns: 1fr 1fr; }
    .form-grid { grid-template-columns: 1fr; }
    .form-grid .span-2, .add-btn { grid-column: span 1; }
    .topbar-right .user-badge .user-name { display: none; }
    .auth-card { padding: 28px 20px; }
  }
`

export default function App() {
  const [session, setSession] = useState(() => {
    const saved = localStorage.getItem('session') || sessionStorage.getItem('session')
    return saved ? JSON.parse(saved) : null
  })
  const currentUser = session?.user || null
  const [authMode, setAuthMode] = useState('login')
  const [authForm, setAuthForm] = useState({ username: '', password: '', confirmPassword: '', acceptTerms: false })
  const [rememberMe, setRememberMe] = useState(true)
  const [authMessage, setAuthMessage] = useState('')
  const [authError, setAuthError] = useState(false)
  const [classes, setClasses] = useState([])
  const [form, setForm] = useState({ course_name: '', instructor: '', day: 'Monday', start_time: '', end_time: '', room: '' })
  const [message, setMessage] = useState('')
  const [messageError, setMessageError] = useState(false)

  const getAuthHeaders = () => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${session?.token || ''}`,
  })

  const fetchClasses = async () => {
    const response = await fetch(`${API_BASE_URL}/classes/`, { headers: getAuthHeaders() })
    if (response.status === 401) { localStorage.removeItem('session'); setSession(null); return }
    setClasses(await response.json())
  }

  useEffect(() => { if (currentUser) fetchClasses() }, [currentUser])

  const onChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }))
  const onAuthChange = (e) => {
    const { name, value, type, checked } = e.target
    setAuthForm(p => ({ ...p, [name]: type === 'checkbox' ? checked : value }))
  }

  const onAuthSubmit = async (e) => {
    e.preventDefault()
    setAuthMessage('')
    setAuthError(false)
    if (authMode === 'register') {
      if (authForm.password !== authForm.confirmPassword) { setAuthError(true); setAuthMessage('Passwords do not match.'); return }
      if (!authForm.acceptTerms) { setAuthError(true); setAuthMessage('Please accept the terms and conditions.'); return }
    }
    const response = await fetch(`${API_BASE_URL}/auth/${authMode === 'login' ? 'login' : 'register'}/`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: authForm.username, password: authForm.password }),
    })
    const data = await response.json()
    if (!response.ok) { setAuthError(true); setAuthMessage(data.error || 'Something went wrong.'); return }
    if (rememberMe) { localStorage.setItem('session', JSON.stringify(data)); sessionStorage.removeItem('session') }
    else { sessionStorage.setItem('session', JSON.stringify(data)); localStorage.removeItem('session') }
    setSession(data)
    setAuthForm({ username: '', password: '', confirmPassword: '', acceptTerms: false })
    setAuthMessage(authMode === 'login' ? 'Login successful.' : 'Account created.')
  }

  const logout = async () => {
    if (session?.token) await fetch(`${API_BASE_URL}/auth/logout/`, { method: 'POST', headers: getAuthHeaders() })
    localStorage.removeItem('session'); sessionStorage.removeItem('session')
    setSession(null); setClasses([])
  }

  const onSubmit = async (e) => {
    e.preventDefault(); setMessage('')
    const response = await fetch(`${API_BASE_URL}/classes/`, {
      method: 'POST', headers: getAuthHeaders(), body: JSON.stringify(form),
    })
    if (!response.ok) { setMessageError(true); setMessage('Please complete all fields correctly.'); return }
    setMessageError(false)
    setForm({ course_name: '', instructor: '', day: 'Monday', start_time: '', end_time: '', room: '' })
    setMessage('Class added successfully.'); fetchClasses()
  }

  const deleteClass = async (id) => {
    await fetch(`${API_BASE_URL}/classes/${id}/`, { method: 'DELETE', headers: getAuthHeaders() })
    fetchClasses()
  }

  const classesToday = classes.filter(c => c.day === todayName).length
  const initials = currentUser?.username?.slice(0, 2) || '??'

  return (
    <>
      <style>{styles}</style>

      {!currentUser ? (
        <div className="auth-wrap">
          <div className="auth-card">
            <div className="auth-logo">
              <div className="auth-logo-icon">📅</div>
              <span>ClassSync</span>
            </div>

            <h1 className="auth-title">{authMode === 'login' ? 'Welcome back' : 'Create your account'}</h1>
            <p className="auth-subtitle">
              {authMode === 'login' ? "No account yet? " : 'Already registered? '}
              <button type="button" onClick={() => { setAuthMode(authMode === 'login' ? 'register' : 'login'); setAuthMessage('') }}>
                {authMode === 'login' ? 'Sign up' : 'Sign in'}
              </button>
            </p>

            <form onSubmit={onAuthSubmit}>
              <div className="field">
                <label htmlFor="username">Email address</label>
                <input id="username" name="username" type="email" placeholder="you@example.com" value={authForm.username} onChange={onAuthChange} required />
              </div>
              <div className="field">
                <label htmlFor="password">Password</label>
                <input id="password" name="password" type="password" placeholder="••••••••" value={authForm.password} onChange={onAuthChange} required />
              </div>
              {authMode === 'register' && (
                <div className="field">
                  <label htmlFor="confirmPassword">Confirm password</label>
                  <input id="confirmPassword" name="confirmPassword" type="password" placeholder="••••••••" value={authForm.confirmPassword} onChange={onAuthChange} required />
                </div>
              )}
              {authMode === 'register' && (
                <div className="checkbox-row">
                  <input id="terms" name="acceptTerms" type="checkbox" checked={authForm.acceptTerms} onChange={onAuthChange} />
                  <label htmlFor="terms">I accept the <span className="inline-link">Terms and Conditions</span></label>
                </div>
              )}
              <div className="checkbox-row" style={{ marginBottom: '20px' }}>
                <input id="remember" type="checkbox" checked={rememberMe} onChange={e => setRememberMe(e.target.checked)} />
                <label htmlFor="remember">Remember me on this device</label>
              </div>
              <button type="submit" className="btn-primary">
                {authMode === 'login' ? 'Sign in' : 'Create account'}
              </button>
            </form>

            {authMessage && <div className={`toast ${authError ? 'error' : 'success'}`}>{authMessage}</div>}
          </div>
        </div>
      ) : (
        <div className="app-root">
          <div className="page-width">

            {/* Topbar */}
            <div className="topbar">
              <div className="topbar-left">
                <div className="topbar-logo">📅</div>
                <span className="topbar-title">ClassSync</span>
              </div>
              <div className="topbar-right">
                <div className="user-badge">
                  <div className="user-avatar">{initials}</div>
                  <span className="user-name">{currentUser.username}</span>
                  <span className="role-pill">{currentUser.is_admin ? 'Admin' : 'User'}</span>
                </div>
                <button className="btn-ghost" onClick={logout}>Sign out</button>
              </div>
            </div>

            {/* Stats */}
            <div className="stats-row">
              <div className="stat-card">
                <div className="stat-label">Total classes</div>
                <div className="stat-value">{classes.length}</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Today — {todayName}</div>
                <div className="stat-value">{classesToday}</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">View mode</div>
                <div className="stat-value" style={{ fontSize: '18px', paddingTop: '4px' }}>
                  {currentUser.is_admin ? 'Admin' : 'Personal'}
                </div>
              </div>
            </div>

            {/* Add Class */}
            <div className="section-card">
              <div className="section-header">
                <span className="section-title">Add a class</span>
              </div>
              <form onSubmit={onSubmit}>
                <div className="form-grid">
                  <input name="course_name" placeholder="Course name" value={form.course_name} onChange={onChange} required />
                  <input name="instructor" placeholder="Instructor" value={form.instructor} onChange={onChange} required />
                  <select name="day" value={form.day} onChange={onChange}>
                    {DAYS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                  <input name="room" placeholder="Room / Location" value={form.room} onChange={onChange} required />
                  <div style={{ display: 'flex', gap: '10px', gridColumn: 'span 2' }}>
                    <div style={{ flex: 1 }}>
                      <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '5px', fontWeight: 500 }}>Start time</label>
                      <input name="start_time" type="time" value={form.start_time} onChange={onChange} required />
                    </div>
                    <div style={{ flex: 1 }}>
                      <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '5px', fontWeight: 500 }}>End time</label>
                      <input name="end_time" type="time" value={form.end_time} onChange={onChange} required />
                    </div>
                  </div>
                  <button type="submit" className="add-btn">
                    <span>＋</span> Add Class
                  </button>
                </div>
              </form>
              {message && <div className={`toast ${messageError ? 'error' : 'success'}`} style={{ marginTop: '14px' }}>{message}</div>}
            </div>

            {/* Table */}
            <div className="section-card" style={{ animationDelay: '0.15s' }}>
              <div className="section-header">
                <span className="section-title">
                  {currentUser.is_admin ? 'All schedules' : 'My schedules'}
                </span>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                  {classes.length} {classes.length === 1 ? 'entry' : 'entries'}
                </span>
              </div>

              {classes.length === 0 ? (
                <div className="empty-state">
                  <p>No classes added yet. Use the form above to get started.</p>
                </div>
              ) : (
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Course</th>
                        <th>Instructor</th>
                        <th>Day</th>
                        <th>Time</th>
                        <th>Room</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {classes.map(item => (
                        <tr key={item.id}>
                          <td><span className="course-name">{item.course_name}</span></td>
                          <td>{item.instructor}</td>
                          <td><span className={`day-badge ${item.day === todayName ? 'today' : ''}`}>{item.day}</span></td>
                          <td><span className="time-tag">{item.start_time} – {item.end_time}</span></td>
                          <td>{item.room}</td>
                          <td><button className="btn-delete" onClick={() => deleteClass(item.id)}>Remove</button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </div>
        </div>
      )}
    </>
  )
}