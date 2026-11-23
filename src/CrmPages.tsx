import { Building2, FileCode2, FileText, History, Upload } from 'lucide-react'
import { useRef, useState, type ChangeEvent } from 'react'
import { useApp } from './app-context'
import {
  applyChange, byteSize, fileError, formatSize, formatTime, MAX_FILE_BYTES, revisionsOf, type CrmPage, type Version,
} from './store'
import { ConfirmDialog, Notes, StatusBadge, Summary, Warning } from './ui'

export function CrmList({ clientId }: { clientId: string }) {
  const { state } = useApp()
  const client = state.clients.find((c) => c.id === clientId)!
  const pages = state.pages.filter((p) => p.clientId === clientId)
  return (
    <>
      <p className="lead">Dashboard HTML milik {client.name} yang dibaca manajer atau SPV client.</p>
      <div className="table-wrap">
        {pages.length === 0 ? (
          <p className="empty">Client ini belum punya CRM Page.</p>
        ) : (
          <table className="table">
            <thead>
              <tr><th scope="col">Page</th><th scope="col">Versions</th><th scope="col">Updated</th><th scope="col">Aksi</th></tr>
            </thead>
            <tbody>
              {pages.map((p) => {
                const versions = state.versions.filter((v) => v.pageId === p.id)
                const pub = versions.find((v) => v.status === 'Published')
                const last = versions.reduce<Version | undefined>((a, b) => (!a || b.updatedAt > a.updatedAt ? b : a), undefined)
                return (
                  <tr key={p.id}>
                    <td data-label="Page">
                      <div className="page-cell">
                        <FileText size={18} aria-hidden />
                        <div>
                          <a className="page-name" href={`#/crm/${p.id}`}>{p.name}</a>
                          <p className="cell-sub">{client.name} <span className="chip">ID {p.id}</span></p>
                        </div>
                      </div>
                    </td>
                    <td data-label="Versions">
                      <p>{pub ? <>Sedang tayang: <strong>v{pub.number}</strong></> : 'Belum ada versi yang tayang'}</p>
                      <p className="cell-sub">{versions.length} versi</p>
                    </td>
                    <td data-label="Updated">
                      {last && <p>{formatTime(last.updatedAt)}</p>}
                      {last && <p className="cell-sub">oleh {last.updatedBy}</p>}
                    </td>
                    <td data-label="Aksi">
                      <a className="btn btn-sm" href={`#/crm/${p.id}`} aria-label={`Kelola versi ${p.name}`}>Kelola versi</a>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>
    </>
  )
}

export function CrmDetail({ page }: { page: CrmPage }) {
  const { state } = useApp()
  const client = state.clients.find((c) => c.id === page.clientId)!
  const versions = state.versions.filter((v) => v.pageId === page.id).sort((a, b) => b.number - a.number)
  return (
    <>
      <div className="detail-head">
        <h2>{page.name} <span className="hash">#{page.id}</span></h2>
        <p className="cell-sub"><Building2 size={14} aria-hidden /> {client.name}</p>
      </div>
      <Notes>
        Upload mengganti file dashboard pada versi yang dipilih. Ringkasan selalu tampil sebelum file diganti, dan file
        lama tetap tersimpan di riwayat.
      </Notes>
      <ul className="version-list">
        {versions.map((v) => <VersionCard key={v.id} page={page} version={v} />)}
      </ul>
    </>
  )
}

type Pending = { name: string; size: number; content: string }

function VersionCard({ page, version: v }: { page: CrmPage; version: Version }) {
  const { state, commit, notify } = useApp()
  const input = useRef<HTMLInputElement>(null)
  const [pending, setPending] = useState<Pending | null>(null)
  const label = `v${v.number}`
  const isPublished = v.status === 'Published'
  const lastSeq = revisionsOf(state, 'versi', v.id)[0]?.seq

  async function onFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = '' // supaya file yang sama bisa dipilih lagi
    if (!file) return
    const text = file.size <= MAX_FILE_BYTES ? await file.text() : ''
    const error = fileError(file.name, file.size, text)
    if (error) return notify({ kind: 'error', text: error })
    if (file.name === v.fileName && text === v.fileContent) {
      return notify({ kind: 'info', text: `Tidak ada perubahan: "${file.name}" sama persis dengan file ${label} saat ini, jadi tidak ada revisi baru.` })
    }
    notify(null) // pesan file sebelumnya tidak relevan lagi
    setPending({ name: file.name, size: file.size, content: text })
  }

  function confirm(p: Pending) {
    setPending(null)
    const next = applyChange(state, {
      kind: 'versi', id: v.id, snap: { title: p.name, content: p.content }, action: 'diunggah', now: new Date().toISOString(),
    })
    if (!next) return notify({ kind: 'info', text: `Tidak ada perubahan pada ${label}.` })
    commit(next, `File ${label} ${page.name} berhasil diganti dengan "${p.name}". File lama "${v.fileName}" tersimpan di riwayat sebagai revisi #${lastSeq}.`)
  }

  return (
    <li className={`version-card${isPublished ? ' is-published' : ''}`}>
      <div className="version-main">
        <div className="thumb" aria-hidden="true"><FileCode2 size={32} strokeWidth={1.5} /></div>
        <div className="version-info">
          <div className="version-title">
            <h3>{label}</h3>
            <StatusBadge status={v.status} />
          </div>
          <p className="file-name">{v.fileName}</p>
          <p className="meta-row">
            <span>Ukuran : <b>{formatSize(byteSize(v.fileContent))}</b></span>
            <span>Diubah : <b>{formatTime(v.updatedAt)}</b></span>
            <span>Oleh : <b>{v.updatedBy}</b></span>
          </p>
        </div>
      </div>
      <div className="version-actions">
        <button className="btn btn-sm" onClick={() => input.current?.click()} aria-label={`Upload file untuk ${label}`}>
          <Upload size={14} aria-hidden /> Upload
        </button>
        <input ref={input} type="file" accept=".html,.htm" hidden onChange={onFile} />
        <a className="btn btn-sm" href={`#/riwayat/versi/${v.id}`} aria-label={`Riwayat ${label}`}>
          <History size={14} aria-hidden /> Riwayat
        </a>
      </div>
      {pending && (
        <ConfirmDialog
          title={`Ganti file ${label}?`}
          confirmLabel={isPublished ? `Ganti file ${label} yang sedang tayang` : `Ganti file ${label}`}
          typeToConfirm={isPublished ? label : undefined}
          danger={isPublished}
          onConfirm={() => confirm(pending)}
          onCancel={() => setPending(null)}
        >
          {isPublished && (
            <Warning>
              <strong>Versi ini sedang tayang.</strong> {label} berstatus Published dan sedang dibaca client. Begitu
              dikonfirmasi, client langsung melihat isi file baru.
            </Warning>
          )}
          <Summary rows={[
            ['CRM Page', page.name],
            ['Versi', label],
            ['Status', <StatusBadge status={v.status} />],
            ['File lama', `${v.fileName} (${formatSize(byteSize(v.fileContent))})`],
            ['File baru', `${pending.name} (${formatSize(pending.size)})`],
          ]} />
          <p>
            File lama tetap tersimpan di riwayat (revisi #{lastSeq}) dan bisa dikembalikan kapan saja. Batal tidak
            mengubah apa pun.
          </p>
        </ConfirmDialog>
      )}
    </li>
  )
}
