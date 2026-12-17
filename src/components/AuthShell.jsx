import Landing from './Landing'
import { cx } from './ui'

// Blurred landing page in the back + white card in the middle (matches every auth screen)
export default function AuthShell({ children, width = 'max-w-[360px]' }) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <Landing blurred />
      <div className="fixed inset-0 flex items-center justify-center bg-white/40 p-4">
        <div className={cx('w-full rounded-2xl border border-zinc-100 bg-white p-6 shadow-xl', width)}>{children}</div>
      </div>
    </div>
  )
}
