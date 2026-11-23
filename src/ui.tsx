import { TriangleAlert, X } from 'lucide-react'
import { useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import type { Status } from './store'

/** Modal native: showModal() membuat latar inert (fokus tertahan di modal), Esc ditangani lewat onCancel. */
export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  useLayoutEffect(() => {
    const dialog = ref.current!
    const opener = document.activeElement as HTMLElement | null
    dialog.showModal()
    return () => {
      dialog.close()
      opener?.focus()
    }
  }, [])
  return (
    <dialog ref={ref} className="modal" aria-labelledby={titleId} onCancel={(e) => { e.preventDefault(); onClose() }}>
      <div className="modal-head"><h2 id={titleId}>{title}</h2></div>
      {children}
      {/* Tombol X diletakkan terakhir di DOM supaya fokus awal tetap jatuh ke isian atau tombol Batal */}
      <button type="button" className="icon-btn modal-x" aria-label="Tutup" onClick={onClose}><X size={18} aria-hidden /></button>
    </dialog>
  )
}

type ConfirmProps = {
  title: string
  confirmLabel: string
  /** Bila diisi, tombol konfirmasi baru aktif setelah teks ini diketik (konfirmasi tegas). */
  typeToConfirm?: string
  danger?: boolean
  onConfirm: () => void
  onCancel: () => void
  children: ReactNode
}

export function ConfirmDialog({ title, confirmLabel, typeToConfirm, danger, onConfirm, onCancel, children }: ConfirmProps) {
  const [typed, setTyped] = useState('')
  const inputId = useId()
  const ok = !typeToConfirm || typed.trim().toLowerCase() === typeToConfirm.toLowerCase()
  return (
    <Modal title={title} onClose={onCancel}>
      <form onSubmit={(e) => { e.preventDefault(); if (ok) onConfirm() }}>
        <div className="modal-body">
          {children}
          {typeToConfirm && (
            <div className="field">
              <label htmlFor={inputId}>
                Ketik <strong className="mono">{typeToConfirm}</strong> untuk mengonfirmasi
              </label>
              <input id={inputId} value={typed} onChange={(e) => setTyped(e.target.value)} autoComplete="off" spellCheck={false} />
            </div>
          )}
        </div>
        <div className="modal-foot">
          <button type="button" className="btn" onClick={onCancel}>Batal</button>
          <button type="submit" className={danger ? 'btn btn-danger' : 'btn btn-primary'} disabled={!ok}>{confirmLabel}</button>
        </div>
      </form>
    </Modal>
  )
}

export function Pill({ tone, children }: { tone: 'green' | 'neutral'; children: ReactNode }) {
  return (
    <span className={`pill pill-${tone}`}>
      <span className="dot" aria-hidden="true" />
      {children}
    </span>
  )
}

export function StatusBadge({ status }: { status: Status }) {
  return (
    <Pill tone={status === 'Published' ? 'green' : 'neutral'}>
      {status === 'Published' ? 'Published (tayang)' : status}
    </Pill>
  )
}

export function Warning({ children }: { children: ReactNode }) {
  return (
    <div className="warning">
      <TriangleAlert size={18} aria-hidden />
      <p>{children}</p>
    </div>
  )
}

export function Notes({ children }: { children: ReactNode }) {
  return (
    <div className="notes">
      <p className="notes-label">Notes</p>
      <p>{children}</p>
    </div>
  )
}

export function Summary({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="summary">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  )
}
