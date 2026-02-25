// ─────────────────────────────────────────────────────────────────────────────
// LayoutModal — Import KLE layout into the current project
// ─────────────────────────────────────────────────────────────────────────────

import { Modal }       from './Modal'
import { ImportPanel } from '@/components/panels/ImportPanel'

interface LayoutModalProps {
  isOpen:  boolean
  onClose: () => void
}

export function LayoutModal({ isOpen, onClose }: LayoutModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Import Layout">
      <ImportPanel />
    </Modal>
  )
}
