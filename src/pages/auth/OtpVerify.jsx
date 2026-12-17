import { useEffect, useRef, useState } from 'react'
import AuthShell from '../../components/AuthShell'
import { BackButton, Button, ErrorText, cx } from '../../components/ui'
import { MOCK } from '../../lib/validators'

export default function OtpVerify({ phone, onBack, onSuccess }) {
  const [code, setCode] = useState(Array(6).fill(''))
  const [error, setError] = useState('')
  const [seconds, setSeconds] = useState(30)
  const refs = useRef([])

  useEffect(() => {
    if (seconds <= 0) return
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [seconds])

  const setDigit = (i, v) => {
    if (!/^\d?$/.test(v)) return
    const next = [...code]; next[i] = v; setCode(next); setError('')
    if (v && i < 5) refs.current[i + 1]?.focus()
  }
  const onKey = (i, e) => { if (e.key === 'Backspace' && !code[i] && i > 0) refs.current[i - 1]?.focus() }
  const onPaste = (e) => {
    const d = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (d) { setCode(d.padEnd(6, ' ').split('').map((c) => c.trim())); e.preventDefault() }
  }
  const full = code.every(Boolean)
  const verify = () => (code.join('') === MOCK.correctOtp ? onSuccess() : setError("This code didn't match. Try again."))

  return (
    <AuthShell>
      <BackButton onClick={onBack} />
      <h2 className="text-sm font-medium">Enter verification code</h2>
      <p className="mb-4 mt-1 text-xs text-zinc-500">We sent a 6-digit code to {phone}.</p>
      <div className="flex justify-between" onPaste={onPaste}>
        {code.map((c, i) => (
          <input key={i} ref={(el) => (refs.current[i] = el)} value={c} maxLength={1} inputMode="numeric"
            onChange={(e) => setDigit(i, e.target.value)} onKeyDown={(e) => onKey(i, e)}
            className={cx('h-10 w-10 rounded-lg border text-center text-sm outline-none focus:border-zinc-900',
              error ? 'border-danger text-danger' : 'border-zinc-200')} />
        ))}
      </div>
      <ErrorText>{error}</ErrorText>
      <Button className="mt-4 w-full" disabled={!full} onClick={verify}>Verify</Button>
      <p className="mt-3 text-center text-[10px] text-zinc-500">
        Didn't get a code?{' '}
        {seconds > 0 ? (
          <span>Resend in 00:{String(seconds).padStart(2, '0')}</span>
        ) : (
          <button className="font-semibold text-ink" onClick={() => setSeconds(30)}>Resend</button>
        )}
      </p>
      <p className="mt-2 text-center text-[10px] text-zinc-400">Demo code: {MOCK.correctOtp}</p>
    </AuthShell>
  )
}
