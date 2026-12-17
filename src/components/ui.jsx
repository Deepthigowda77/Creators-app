import { useState } from 'react'
import { AlertTriangle, ArrowLeft, Eye, EyeOff } from 'lucide-react'

export const cx = (...a) => a.filter(Boolean).join(' ')

const variants = {
  dark: 'bg-ink text-white hover:bg-black disabled:bg-zinc-200 disabled:text-zinc-400',
  brand: 'bg-brand text-white hover:opacity-90 disabled:bg-zinc-200 disabled:text-zinc-400',
  ghost: 'border border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50',
  soft: 'bg-zinc-50 border border-zinc-200 text-zinc-800 hover:bg-zinc-100',
  plain: 'text-zinc-600 hover:text-zinc-900',
}
export function Button({ variant = 'dark', className, ...p }) {
  return (
    <button
      {...p}
      className={cx('h-10 rounded-lg px-4 text-sm font-medium transition disabled:cursor-not-allowed', variants[variant], className)}
    />
  )
}

export function ErrorText({ children }) {
  if (!children) return null
  return (
    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-danger">
      <AlertTriangle size={12} /> {children}
    </p>
  )
}

export function TextField({ label, error, right, className, ...p }) {
  return (
    <label className={cx('block', className)}>
      {label && <span className="mb-1 block text-xs font-medium text-zinc-600">{label}</span>}
      <span className="relative block">
        <input
          {...p}
          className={cx(
            'h-10 w-full rounded-lg border bg-white px-3 text-sm outline-none placeholder:text-zinc-400 focus:border-zinc-900',
            error ? 'border-danger' : 'border-zinc-200',
            right && 'pr-10'
          )}
        />
        {right && <span className="absolute inset-y-0 right-3 flex items-center">{right}</span>}
      </span>
      <ErrorText>{error}</ErrorText>
    </label>
  )
}

export function PasswordField({ error, ...p }) {
  const [show, setShow] = useState(false)
  return (
    <TextField
      {...p}
      error={error}
      type={show ? 'text' : 'password'}
      right={
        <button type="button" onClick={() => setShow(!show)} className="text-zinc-500" aria-label="Toggle password">
          {show ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      }
    />
  )
}

export function BackButton({ onClick }) {
  return (
    <button onClick={onClick} className="mb-4 text-zinc-500 hover:text-zinc-900" aria-label="Back">
      <ArrowLeft size={16} />
    </button>
  )
}

export function EmailChip({ value, onEdit }) {
  return (
    <div className="mb-5 flex h-10 items-center justify-between rounded-lg bg-sand px-3 text-sm">
      <span>{value}</span>
      <button onClick={onEdit} className="text-xs font-semibold">Edit</button>
    </div>
  )
}

export function Modal({ children, width = 'max-w-sm' }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
      <div className={cx('w-full rounded-2xl bg-white p-6 shadow-2xl', width)}>{children}</div>
    </div>
  )
}
