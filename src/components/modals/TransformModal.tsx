// ─────────────────────────────────────────────────────────────────────────────
// TransformModal — global layout transform controls (stagger, split, tenting)
// ─────────────────────────────────────────────────────────────────────────────

import { Modal }          from './Modal'
import { TransformPanel } from '@/components/panels/TransformPanel'

interface TransformModalProps {
  isOpen:  boolean
  onClose: () => void
}

export function TransformModal({ isOpen, onClose }: TransformModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Transforms" width="min(460px, calc(100vw - 2rem))">
      <TransformPanel />
    </Modal>
  )
}
