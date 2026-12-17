import { useEffect, useState } from 'react'
import { ShieldCheck, Sparkles, Users, LogOut, ArrowRight, LockKeyhole, Activity } from 'lucide-react'
import { apiRequest } from './api'

const emptyForm = { name: '', email: '', password: '' }

export default function App() {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState(emptyForm)
  const [user, setUser] = useState(null)
  const [users, setUsers] = useState([])
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function loadMe() {
    try {
      const me = await apiRequest('/auth/me')
      setUser(me)
    } catch {
      sessionStorage.removeItem('access_token')
      setUser(null)
    }
  }

  useEffect(() => { if (sessionStorage.getItem('access_token')) loadMe() }, [])

  async function submit(event) {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      if (mode === 'signup') {
        await apiRequest('/auth/signup', { method: 'POST', body: JSON.stringify(form) })
      }
      const result = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: form.email, password: form.password }),
      })
      sessionStorage.setItem('access_token', result.access_token)
      setUser(result.user)
      setForm(emptyForm)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  async function fetchUsers() {
    setError('')
    try { setUsers(await apiRequest('/admin/users')) }
    catch (err) { setError(err.message) }
  }

  function logout() {
    sessionStorage.removeItem('access_token')
    setUser(null)
    setUsers([])
    setMode('login')
  }

  return (
    <main className="min-h-screen px-4 py-8 md:px-8">
      <header className="mx-auto flex max-w-6xl items-center justify-between">
        <a className="brand" href="#"><span className="brand-mark"><Sparkles size={19}/></span> orbit<span className="brand-dot">.</span></a>
        <div className="flex items-center gap-3 text-sm text-slate-400">
          <span className="hidden sm:inline-flex items-center gap-2"><span className="status-dot"/> API workspace</span>
          {user && <button className="btn-quiet" onClick={logout}><LogOut size={16}/> Sign out</button>}
        </div>
      </header>

      {!user ? (
        <section className="mx-auto grid max-w-6xl items-center gap-12 py-14 lg:grid-cols-[1.05fr_.95fr] lg:py-24">
          <div className="space-y-7">
            <div className="eyebrow"><ShieldCheck size={15}/> Secure access · Role-aware workspace</div>
            <h1 className="hero-title">Your work.<br/><span>One secure</span> space.</h1>
            <p className="max-w-lg text-lg leading-8 text-slate-400">A modern workspace powered by secure authentication, protected APIs, and clear access controls.</p>
            <div className="grid max-w-lg grid-cols-2 gap-3">
              <Feature icon={<LockKeyhole/>} title="JWT security" detail="Protected sessions"/>
              <Feature icon={<Users/>} title="Role access" detail="User & admin roles"/>
              <Feature icon={<Activity/>} title="REST API" detail="Validated endpoints"/>
              <Feature icon={<ShieldCheck/>} title="Encrypted" detail="Hashed passwords"/>
            </div>
          </div>

          <div className="auth-card">
            <div className="mb-7">
              <div className="mb-3 inline-flex rounded-xl bg-blue-400/10 p-3 text-blue-300"><LockKeyhole size={22}/></div>
              <h2 className="text-2xl font-semibold text-white">{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2>
              <p className="mt-2 text-sm text-slate-400">{mode === 'login' ? 'Sign in to continue to your workspace.' : 'Get started with your secure workspace.'}</p>
            </div>
            <form onSubmit={submit} className="space-y-4">
              {mode === 'signup' && <Field label="Full name" value={form.name} onChange={v => setForm({...form, name:v})} placeholder="Your name" />}
              <Field label="Email address" type="email" value={form.email} onChange={v => setForm({...form, email:v})} placeholder="you@example.com" />
              <Field label="Password" type="password" value={form.password} onChange={v => setForm({...form, password:v})} placeholder="At least 8 characters" />
              {error && <p className="error-box">{error}</p>}
              <button className="btn-primary w-full" disabled={busy}>{busy ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'} <ArrowRight size={17}/></button>
            </form>
            <p className="mt-6 text-center text-sm text-slate-400">
              {mode === 'login' ? "Don't have an account?" : 'Already registered?'}{' '}
              <button className="text-link" onClick={() => {setMode(mode === 'login' ? 'signup' : 'login'); setError('')}}>{mode === 'login' ? 'Create one' : 'Sign in'}</button>
            </p>
            <p className="mt-7 border-t border-white/10 pt-5 text-center text-xs leading-5 text-slate-500">Passwords are hashed on the server. Access to protected resources is verified by the API.</p>
          </div>
        </section>
      ) : (
        <section className="mx-auto max-w-6xl py-14">
          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div><div className="eyebrow"><span className="status-dot"/> Authenticated session</div><h1 className="mt-4 text-4xl font-semibold text-white">Hello, {user.name.split(' ')[0]}.</h1><p className="mt-2 text-slate-400">Your secure workspace is ready.</p></div>
            <span className="role-pill">{user.role} access</span>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <Stat title="Account status" value="Verified session" caption="JWT accepted by API" icon={<ShieldCheck/>}/>
            <Stat title="Access level" value={user.role.toUpperCase()} caption="Role-based permissions" icon={<LockKeyhole/>}/>
            <Stat title="Account email" value={user.email} caption="Authenticated identity" icon={<Users/>}/>
          </div>
          <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_1.2fr]">
            <div className="surface-card"><h3 className="text-lg font-semibold text-white">Account details</h3><div className="mt-5 space-y-4"><Info label="Name" value={user.name}/><Info label="Email" value={user.email}/><Info label="User ID" value={user.id}/><Info label="Role" value={user.role}/></div></div>
            <div className="surface-card"><h3 className="text-lg font-semibold text-white">Protected resources</h3><p className="mt-2 text-sm text-slate-400">This panel is rendered after the backend validates your bearer token.</p>
              {user.role === 'admin' ? <><button className="btn-primary mt-5" onClick={fetchUsers}><Users size={17}/> Load user directory</button>{error && <p className="error-box mt-3">{error}</p>}{users.length > 0 && <div className="mt-5 divide-y divide-white/10">{users.map(item => <div key={item.id} className="flex justify-between py-3 text-sm"><span className="text-white">{item.name}</span><span className="text-slate-400">{item.role}</span></div>)}</div>}</> : <div className="mt-5 rounded-xl border border-blue-300/15 bg-blue-300/5 p-4 text-sm text-blue-100">Your standard user role can access personal account resources. Admin endpoints are restricted.</div>}
            </div>
          </div>
        </section>
      )}
      <footer className="mx-auto mt-8 max-w-6xl border-t border-white/10 py-6 text-center text-xs text-slate-500">ORBIT WORKSPACE · SECURE FULL-STACK APPLICATION</footer>
    </main>
  )
}

function Field({label, value, onChange, placeholder, type='text'}) {
  return <label className="block"><span className="mb-2 block text-sm font-medium text-slate-300">{label}</span><input className="input-field" type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} required autoComplete={type==='password' ? 'current-password' : 'email'}/></label>
}
function Feature({icon,title,detail}) { return <div className="feature-card"><span className="feature-icon">{icon}</span><div className="font-medium text-slate-200">{title}</div><div className="mt-1 text-xs text-slate-500">{detail}</div></div> }
function Stat({title,value,caption,icon}) { return <div className="surface-card"><div className="flex items-center justify-between text-sm text-slate-400">{title}<span className="text-blue-300">{icon}</span></div><div className="mt-4 break-words text-xl font-semibold text-white">{value}</div><div className="mt-2 text-xs text-slate-500">{caption}</div></div> }
function Info({label,value}) { return <div className="flex justify-between gap-4 border-b border-white/10 pb-3 text-sm"><span className="text-slate-500">{label}</span><span className="break-all text-slate-200">{value}</span></div> }
