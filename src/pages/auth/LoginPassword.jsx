import { useState } from 'react'
import AuthShell from '../../components/AuthShell'
import { BackButton, Button, EmailChip, PasswordField } from '../../components/ui'
import { MOCK } from '../../lib/validators'

export default function LoginPassword({ email, onBack, onForgot, onSuccess }) {
  const [pw, setPw] = useState('')
  const [error, setError] = useState('')

  const submit = () => (pw === MOCK.correctPassword ? onSuccess() : setError('Incorrect password. Try again or reset it.'))

  return (
    <AuthShell>
      <BackButton onClick={onBack} />
      <EmailChip value={email} onEdit={onBack} />
      <h2 className="text-sm font-medium">Enter your password</h2>
      <p className="mb-3 mt-1 text-xs text-zinc-500">Welcome back! Enter your password to continue.</p>
      <PasswordField placeholder="Enter your password" value={pw} error={error}
        onChange={(e) => { setPw(e.target.value); setError('') }}
        onKeyDown={(e) => e.key === 'Enter' && pw && submit()} />
      <div className="mt-2 text-right">
        <button onClick={onForgot} className="text-xs font-semibold">Forgot password?</button>
      </div>
      <Button className="mt-4 w-full" disabled={!pw} onClick={submit}>Log In</Button>
      <p className="mt-3 text-center text-[10px] text-zinc-400">Demo password: {MOCK.correctPassword}</p>
    </AuthShell>
  )
}
