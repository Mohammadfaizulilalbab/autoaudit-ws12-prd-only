import { Activity, Bot, Building2, Clock, History, Pencil, Save, User } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useApp } from './app-context'
import { applyChange, auditImpactMessage, auditsUsing, formatTime, revisionsOf, type Prompt } from './store'
import { Pill } from './ui'

// Batas panjang nama mengikuti penghitung "n/120" di Edit Saved Prompt AutoAudit (ACUAN-TAMPILAN 4.4).
const NAME_MAX = 120

export function PromptList({ clientId }: { clientId: string }) {
  const { state } = useApp()
  const client = state.clients.find((c) => c.id === clientId)!
  const prompts = state.prompts.filter((p) => p.clientId === clientId)
  return (
    <>
      <p className="lead">Aturan audit milik {client.name}. Continuous Audit memakai prompt berdasarkan ID-nya.</p>
      <ul className="prompt-list">
        {prompts.map((p, i) => {
          const used = auditsUsing(state, p.id).length
          return (
            <li key={p.id} className="prompt-card">
              <div className="prompt-side">
                <span className={`icon-box tone-${i % 6}`} aria-hidden="true"><Bot size={24} strokeWidth={1.75} /></span>
                <Pill tone="green">Active</Pill>
              </div>
              <div className="prompt-body">
                <p className="company"><Building2 size={12} aria-hidden /> {client.name}</p>
                <h2 className="prompt-title"><a href={`#/prompt/${p.id}`}>{p.name}</a></h2>
                <p className="prompt-id">ID {p.id}</p>
                <p className="snippet">{p.content}</p>
                <p className="meta-row">
                  <span><Clock size={12} aria-hidden /> Diubah: {formatTime(p.updatedAt)}</span>
                  <span><User size={12} aria-hidden /> Oleh: {p.updatedBy}</span>
                  {used
                    ? <span><Activity size={12} aria-hidden /> Dipakai {used} Continuous Audit</span>
                    : <span className="chip-warn">Tidak dipakai audit</span>}
                </p>
              </div>
              <div className="prompt-actions">
                <a className="btn btn-dark" href={`#/prompt/${p.id}`} aria-label={`Edit ${p.name}`}><Pencil size={14} aria-hidden /> Edit</a>
                <a className="btn" href={`#/riwayat/prompt/${p.id}`} aria-label={`Riwayat ${p.name}`}><History size={14} aria-hidden /> Riwayat</a>
              </div>
            </li>
          )
        })}
      </ul>
    </>
  )
}

export function PromptEdit({ prompt: p }: { prompt: Prompt }) {
  const { state, commit, notify } = useApp()
  const [name, setName] = useState(p.name)
  const [content, setContent] = useState(p.content)
  const [errors, setErrors] = useState<{ name?: string; content?: string }>({})
  const audits = auditsUsing(state, p.id)
  const client = state.clients.find((c) => c.id === p.clientId)!

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const errs = {
      name: name.trim() ? undefined : 'Nama wajib diisi dan tidak boleh hanya spasi.',
      content: content.trim() ? undefined : 'Isi prompt wajib diisi dan tidak boleh hanya spasi.',
    }
    setErrors(errs)
    if (errs.name || errs.content) {
      document.getElementById(errs.name ? 'prompt-nama' : 'prompt-isi')?.focus()
      return
    }
    const next = applyChange(state, {
      kind: 'prompt', id: p.id, snap: { title: name.trim(), content }, action: 'disimpan', now: new Date().toISOString(),
    })
    if (!next) return notify({ kind: 'info', text: 'Tidak ada perubahan: nama dan isi sama persis dengan yang tersimpan, jadi tidak ada revisi baru.' })
    const seq = revisionsOf(next, 'prompt', p.id)[0].seq
    if (commit(next, `Perubahan disimpan sebagai revisi #${seq}. ${auditImpactMessage(next, p.id)}`)) setName(name.trim())
  }

  return (
    <form className="card edit-grid" onSubmit={onSubmit} noValidate>
      <div className="edit-side">
        <section aria-labelledby="info-prompt">
          <h2 id="info-prompt" className="field-label">Info Prompt</h2>
          <dl className="info-list">
            <div><dt>ID</dt><dd className="mono">{p.id}</dd></div>
            <div><dt>Company</dt><dd>{client.name}</dd></div>
            <div><dt>Status</dt><dd><Pill tone="green">Active</Pill></dd></div>
          </dl>
        </section>

        <section className="usage-card" aria-labelledby="dipakai-oleh">
          <h2 id="dipakai-oleh">Dipakai oleh Continuous Audit</h2>
          <p className="usage-count">{audits.length} audit</p>
          {audits.length > 0 ? (
            <>
              <ul className="audit-list">
                {audits.map((a) => (
                  <li key={a.id}>
                    <strong>{a.name}</strong>
                    <span className="sched">Jadwal: {a.schedule}</span>
                    <Pill tone={a.status === 'Aktif' ? 'green' : 'neutral'}>{a.status}</Pill>
                  </li>
                ))}
              </ul>
              <p className="hint">
                Audit di atas menunjuk prompt ini lewat ID {p.id}. Setelah disimpan, semuanya memakai isi baru pada
                jadwal berikutnya tanpa perlu memilih ulang prompt.
              </p>
            </>
          ) : (
            <>
              <span className="chip-warn">Tidak dipakai audit</span>
              <p className="hint">
                Prompt ini punya ID sendiri ({p.id}). Mengubahnya tidak memengaruhi laporan mana pun sampai prompt ini
                dipilih di pengaturan Continuous Audit.
              </p>
            </>
          )}
        </section>
      </div>

      <div className="edit-main">
        <div className="edit-top">
          <div className="name-field">
            <label htmlFor="prompt-nama" className="field-label">Nama Prompt <span className="req" aria-hidden="true">*</span></label>
            <div className="name-row">
              <input
                id="prompt-nama" className="name-input" value={name} maxLength={NAME_MAX} onChange={(e) => setName(e.target.value)}
                aria-invalid={!!errors.name} aria-describedby={errors.name ? 'err-nama' : undefined} required
              />
              <span className="counter" aria-label={`${name.length} dari ${NAME_MAX} karakter`}>{name.length}/{NAME_MAX}</span>
            </div>
            {errors.name && <p id="err-nama" className="error">{errors.name}</p>}
          </div>
          <div className="actions">
            <a className="btn btn-danger" href={`#/k/${p.clientId}/prompt`}>Batal</a>
            <a className="btn" href={`#/riwayat/prompt/${p.id}`}><History size={16} aria-hidden /> Riwayat</a>
            <button type="submit" className="btn btn-dark"><Save size={16} aria-hidden /> Simpan Perubahan</button>
          </div>
        </div>
        <div className="field">
          <label htmlFor="prompt-isi" className="field-label">Isi Prompt <span className="req" aria-hidden="true">*</span></label>
          <textarea
            id="prompt-isi" className="prompt-textarea" value={content} onChange={(e) => setContent(e.target.value)}
            aria-invalid={!!errors.content} aria-describedby={errors.content ? 'err-isi' : undefined} required
          />
          {errors.content && <p id="err-isi" className="error">{errors.content}</p>}
        </div>
      </div>
    </form>
  )
}

export function AuditList({ clientId }: { clientId: string }) {
  const { state } = useApp()
  const client = state.clients.find((c) => c.id === clientId)!
  const audits = state.audits.filter((a) => a.clientId === clientId)
  return (
    <>
      <p className="lead">
        Audit terjadwal milik {client.name}. Halaman ini hanya untuk melihat; mengganti prompt pada pengaturan audit
        berada di luar cakupan prototype ini.
      </p>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr><th scope="col">Audit</th><th scope="col">Jadwal</th><th scope="col">Status</th><th scope="col">Saved Prompt</th></tr>
          </thead>
          <tbody>
            {audits.map((a) => {
              const prompt = state.prompts.find((p) => p.id === a.promptId)
              return (
                <tr key={a.id}>
                  <td data-label="Audit"><strong className="audit-name">{a.name}</strong></td>
                  <td data-label="Jadwal">{a.schedule}</td>
                  <td data-label="Status"><Pill tone={a.status === 'Aktif' ? 'green' : 'neutral'}>{a.status}</Pill></td>
                  <td data-label="Saved Prompt"><a href={`#/prompt/${a.promptId}`}>{a.promptId} · {prompt?.name}</a></td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </>
  )
}
