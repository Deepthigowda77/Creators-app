import { useState } from 'react'
import AuthShell from '../../components/AuthShell'
import { BackButton, Button, EmailChip } from '../../components/ui'

// Two states in one file: "request" (3b-recovery-1) and "sent" (3b-recovery-2)
export default function ForgotPassword({ email, onBack, onDone }) {
  const [sent, setSent] = useState(false)
  const [resent, setResent] = useState(false)

  return (
    <AuthShell>
      <BackButton onClick={onBack} />
      <EmailChip value={email} onEdit={onBack} />
      {!sent ? (
        <>
          <h2 className="text-sm font-medium">Reset your password</h2>
          <p className="mb-4 mt-1 text-xs text-zinc-500">We'll send a reset link to the email above.</p>
          <Button className="w-full" onClick={() => setSent(true)}>Send Reset Link</Button>
        </>
      ) : (
        <>
          <h2 className="text-sm font-medium">Check your inbox</h2>
          <p className="mb-4 mt-1 text-xs text-zinc-500">We've sent a password reset link to {email}.</p>
          <Button className="w-full" onClick={onDone}>Back to Log In</Button>
          <p className="mt-4 text-[11px] text-zinc-500">
            Didn't get it?{' '}
            <button className="font-semibold text-ink" onClick={() => setResent(true)}>Resend link</button>
            {resent && <span className="ml-2 text-emerald-600">Sent again.</span>}
          </p>
        </>
      )}
    </AuthShell>
  )
}
