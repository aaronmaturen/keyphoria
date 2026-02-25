// ─────────────────────────────────────────────────────────────────────────────
// Modal — reusable modal shell
//
// Handles:
//   • Portal to document.body (floats above the three-column grid)
//   • Backdrop (click → close)
//   • Escape key → close
//   • Initial focus on the ✕ button
//   • Entrance animations (modal-fade-in / modal-slide-up from app.css)
//
// Usage:
//   <Modal isOpen={open} onClose={close} title="My Modal">
//     <MyContent />
//   </Modal>
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

export interface ModalProps {
  isOpen:    boolean
  onClose:   () => void
  title:     string
  /** Accessible label for the dialog element — defaults to title */
  ariaLabel?: string
  /** Max width of the panel in CSS units. Default: min(580px, calc(100vw - 2rem)) */
  width?:    string
  children:  ReactNode
}

export function Modal({ isOpen, onClose, title, ariaLabel, width, children }: ModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null)

  // Escape → close
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  // Focus the close button on open (after paint)
  useEffect(() => {
    if (!isOpen) return
    const id = requestAnimationFrame(() => closeBtnRef.current?.focus())
    return () => cancelAnimationFrame(id)
  }, [isOpen])

  if (!isOpen) return null

  const panelWidth = width ?? 'min(580px, calc(100vw - 2rem))'

  return createPortal(
    // ── Backdrop ────────────────────────────────────────────────────────────
    <div
      onClick={onClose}
      style={{
        position:       'fixed',
        inset:          0,
        zIndex:         1000,
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        background:     'oklch(0 0 0 / 0.60)',
        backdropFilter: 'blur(2px)',
        animation:      'modal-fade-in 0.15s ease',
      }}
    >
      {/* ── Panel ──────────────────────────────────────────────────────── */}
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel ?? title}
        style={{
          display:       'flex',
          flexDirection: 'column',
          width:         panelWidth,
          maxHeight:     'min(80vh, 720px)',
          background:    'var(--color-surface)',
          border:        '1px solid var(--color-border)',
          borderRadius:  '10px',
          boxShadow:     'var(--shadow-panel)',
          overflow:      'hidden',
          animation:     'modal-slide-up 0.18s ease',
        }}
      >
        {/* ── Header ─────────────────────────────────────────────────── */}
        <div
          style={{
            display:      'flex',
            alignItems:   'center',
            gap:          '0.75rem',
            padding:      '1rem 1.5rem',
            borderBottom: '1px solid var(--color-border)',
            flexShrink:   0,
          }}
        >
          <span
            style={{
              flex:          1,
              fontFamily:    'var(--font-heading)',
              fontSize:      '1rem',
              fontWeight:    700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color:         'var(--color-text)',
            }}
          >
            {title}
          </span>

          <button
            ref={closeBtnRef}
            onClick={onClose}
            aria-label={`Close ${title}`}
            style={{
              display:        'flex',
              alignItems:     'center',
              justifyContent: 'center',
              width:          '1.75rem',
              height:         '1.75rem',
              padding:        0,
              background:     'transparent',
              border:         '1px solid transparent',
              borderRadius:   '4px',
              color:          'var(--color-text-muted)',
              fontSize:       '1rem',
              lineHeight:     1,
              cursor:         'pointer',
              flexShrink:     0,
              transition:     'color 0.12s, border-color 0.12s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color       = 'var(--color-text)'
              e.currentTarget.style.borderColor = 'var(--color-border)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color       = 'var(--color-text-muted)'
              e.currentTarget.style.borderColor = 'transparent'
            }}
          >
            ✕
          </button>
        </div>

        {/* ── Scrollable body ─────────────────────────────────────────── */}
        <div
          style={{
            flex:           1,
            overflowY:      'auto',
            padding:        '1.25rem 1.5rem',
            scrollbarWidth: 'thin',
            scrollbarColor: 'var(--color-surface-2) transparent',
          }}
        >
          {children}
        </div>
      </div>
    </div>,
    document.body,
  )
}
