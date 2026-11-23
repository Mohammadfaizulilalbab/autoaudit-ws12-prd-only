import {
  ArrowLeft, Bookmark, CalendarClock, CircleAlert, CircleCheck, Info, Menu, PanelsTopLeft, RotateCcw, X, type LucideIcon,
} from 'lucide-react'
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { AppCtx, type Ctx, type Notice } from './app-context'
import { CrmDetail, CrmList } from './CrmPages'
import { History } from './History'
import { AuditList, PromptEdit, PromptList } from './Prompts'
import { load, save, seed, USER, type State } from './store'
import { ConfirmDialog } from './ui'

type Section = 'crm' | 'prompt' | 'audit'
const SECTIONS: Record<Section, string> = { crm: 'CRM Pages', prompt: 'Saved Prompt', audit: 'Continuous Audit' }
const NAV: { group: string; items: [Section, LucideIcon][] }[] = [
  { group: 'Company', items: [['crm', PanelsTopLeft]] },
  { group: 'Active Agent', items: [['prompt', Bookmark], ['audit', CalendarClock]] },
]
const TOAST_ICON = { ok: CircleCheck, info: Info, error: CircleAlert }

// Hash routing: GitHub Pages tidak punya fallback SPA, jadi memuat ulang #/... di subpath repo tetap jalan.
const subscribe = (cb: () => void) => {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}
const useHashPath = () => useSyncExternalStore(subscribe, () => window.location.hash.slice(1) || '/')

type Route = {
  title: string
  el: ReactNode
  clientId?: string
  section?: Section
  /** Halaman daftar yang bergantung pada client: tampilkan pemilih Companies di top bar. */
  list?: boolean
  back?: { href: string; label: string }
}

function resolve(s: State, path: string): Route {
  const [a, b, c] = path.split('/').filter(Boolean)
  const list = (clientId: string, section: Section): Route => ({
    title: SECTIONS[section], clientId, section, list: true,
    el: section === 'crm' ? <CrmList clientId={clientId} /> : section === 'prompt' ? <PromptList clientId={clientId} /> : <AuditList clientId={clientId} />,
  })
  if (!a) return list(s.clients[0].id, 'crm')
  if (a === 'k' && s.clients.some((x) => x.id === b) && c && c in SECTIONS) return list(b, c as Section)
  if (a === 'crm') {
    const page = s.pages.find((x) => x.id === b)
    if (page) {
      return {
        title: 'Manage HTML', clientId: page.clientId, section: 'crm', el: <CrmDetail page={page} />,
        back: { href: `#/k/${page.clientId}/crm`, label: 'Kembali ke semua CRM Page' },
      }
    }
  }
  if (a === 'prompt') {
    const prompt = s.prompts.find((x) => x.id === b)
    if (prompt) {
      return {
        title: 'Edit Saved Prompt', clientId: prompt.clientId, section: 'prompt', el: <PromptEdit key={prompt.id} prompt={prompt} />,
        back: { href: `#/k/${prompt.clientId}/prompt`, label: 'Kembali ke semua Saved Prompt' },
      }
    }
  }
  if (a === 'riwayat' && b === 'prompt') {
    const prompt = s.prompts.find((x) => x.id === c)
    if (prompt) {
      return {
        title: 'Riwayat Saved Prompt', clientId: prompt.clientId, section: 'prompt', el: <History key={path} kind="prompt" id={c} />,
        back: { href: `#/prompt/${c}`, label: 'Kembali ke halaman edit prompt' },
      }
    }
  }
  if (a === 'riwayat' && b === 'versi') {
    const version = s.versions.find((x) => x.id === c)
    const page = version && s.pages.find((x) => x.id === version.pageId)
    if (page) {
      return {
        title: 'Riwayat Versi', clientId: page.clientId, section: 'crm', el: <History key={path} kind="versi" id={c} />,
        back: { href: `#/crm/${page.id}`, label: `Kembali ke ${page.name}` },
      }
    }
  }
  return {
    title: 'Halaman tidak ditemukan',
    el: <p><a href="#/">Kembali ke CRM Pages</a></p>,
  }
}

export default function App() {
  const [state, setState] = useState(load)
  const [notice, setNotice] = useState<Notice | null>(null)
  const [resetOpen, setResetOpen] = useState(false)
  const [resetCount, setResetCount] = useState(0) // memaksa formulir yang terbuka memuat ulang data setelah atur ulang
  const [menuOpen, setMenuOpen] = useState(false)
  const menuBtn = useRef<HTMLButtonElement>(null)
  const sidebar = useRef<HTMLElement>(null)
  const path = useHashPath()

  useEffect(() => {
    setNotice(null)
    setMenuOpen(false)
    window.scrollTo(0, 0)
  }, [path])

  // Drawer (di bawah 1024 px): fokus ke menu saat dibuka, Esc menutup dan mengembalikan fokus ke tombol menu.
  useEffect(() => {
    if (!menuOpen) return
    sidebar.current?.querySelector<HTMLElement>('a, button')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setMenuOpen(false)
      menuBtn.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const ctx: Ctx = {
    state,
    notify: setNotice,
    commit: (next, okText) => {
      try {
        save(next)
      } catch {
        setNotice({ kind: 'error', text: 'Gagal menyimpan ke penyimpanan browser (mungkin kuota penuh). Tidak ada data yang diubah.' })
        return false
      }
      setState(next)
      setNotice({ kind: 'ok', text: okText })
      return true
    },
  }

  const route = resolve(state, path)
  const clientId = route.clientId ?? state.clients[0].id
  const ToastIcon = notice && TOAST_ICON[notice.kind]

  return (
    <AppCtx.Provider value={ctx}>
      <a className="skip" href="#konten" onClick={(e) => { e.preventDefault(); document.getElementById('konten')?.focus() }}>
        Lewati ke konten
      </a>
      <div className="shell">
        <aside id="sidebar" ref={sidebar} className={`sidebar${menuOpen ? ' open' : ''}`} aria-label="Menu utama">
          <div className="logo">
            <strong>AutoAudit</strong>
            <small>Tiruan untuk Worksheet 12</small>
          </div>
          <nav aria-label="Bagian aplikasi">
            {NAV.map(({ group, items }) => (
              <div key={group}>
                <p className="nav-label">{group}</p>
                <ul>
                  {items.map(([key, Icon]) => (
                    <li key={key}>
                      <a className="nav-item" href={`#/k/${clientId}/${key}`} aria-current={route.section === key ? 'page' : undefined}>
                        <Icon size={20} strokeWidth={1.5} aria-hidden />
                        {SECTIONS[key]}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <div className="sidebar-foot">
            <button className="nav-item" onClick={() => { setMenuOpen(false); setResetOpen(true) }}>
              <RotateCcw size={20} strokeWidth={1.5} aria-hidden />
              Atur ulang data contoh
            </button>
          </div>
        </aside>
        {menuOpen && <button className="scrim" aria-label="Tutup menu" tabIndex={-1} onClick={() => setMenuOpen(false)} />}

        <div className="main-col">
          <header className="topbar">
            <div className="title-group">
              <button
                ref={menuBtn} className="icon-btn menu-btn" aria-label="Buka menu" aria-expanded={menuOpen} aria-controls="sidebar"
                onClick={() => setMenuOpen(true)}
              >
                <Menu size={20} aria-hidden />
              </button>
              {route.back && (
                <a className="icon-btn" href={route.back.href} aria-label={route.back.label} title={route.back.label}>
                  <ArrowLeft size={18} aria-hidden />
                </a>
              )}
              <h1 className="page-title">{route.title}</h1>
            </div>
            {route.list && (
              <label className="company-pick">
                <span>Companies</span>
                <select value={clientId} onChange={(e) => { window.location.hash = `#/k/${e.target.value}/${route.section}` }}>
                  {state.clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </label>
            )}
            <div className="profile" title={`Masuk sebagai ${USER}`}>
              <span className="avatar" aria-hidden="true">RP</span>
              <span className="profile-text">
                <strong>Raka</strong>
                <small>System Implementor</small>
              </span>
              <span className="sr-only">Masuk sebagai {USER}</span>
            </div>
          </header>
          <main key={resetCount} id="konten" className="content" tabIndex={-1}>{route.el}</main>
        </div>
      </div>

      <div className="toast-area" aria-live="polite">
        {notice && ToastIcon && (
          <div className={`toast toast-${notice.kind}`}>
            <ToastIcon className="toast-icon" size={20} aria-hidden />
            <p>{notice.text}</p>
            <button className="icon-btn" aria-label="Tutup pesan" onClick={() => setNotice(null)}><X size={16} aria-hidden /></button>
          </div>
        )}
      </div>

      {resetOpen && (
        <ConfirmDialog
          title="Atur ulang data contoh?"
          confirmLabel="Atur ulang semua data"
          danger
          onCancel={() => setResetOpen(false)}
          onConfirm={() => {
            setResetOpen(false)
            if (ctx.commit(seed(), 'Data contoh dikembalikan ke keadaan awal.')) setResetCount((n) => n + 1)
          }}
        >
          <p>
            Semua perubahan prompt, file dashboard, dan revisi yang dibuat di browser ini akan dihapus, lalu data kembali
            ke keadaan awal. Tindakan ini tidak bisa dibatalkan.
          </p>
        </ConfirmDialog>
      )}
    </AppCtx.Provider>
  )
}
