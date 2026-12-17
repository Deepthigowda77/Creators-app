import { useState } from 'react'
import AuthShell from '../../components/AuthShell'
import { BackButton, Button, EmailChip, PasswordField } from '../../components/ui'
import { isStrongPassword } from '../../lib/validators'

export default function CreatePassword({ email, onBack, onSuccess }) {
  const [pw, setPw] = useState('')
  const [error, setError] = useState('')

  const submit = () =>
    isStrongPassword(pw) ? onSuccess() : setError('Password must be 8+ characters and include a letter, a number, and a symbol.')

  return (
    <AuthShell>
      <BackButton onClick={onBack} />
      <EmailChip value={email} onEdit={onBack} />
      <h2 className="text-sm font-medium">Create a password</h2>
      <p className="mb-3 mt-1 text-xs text-zinc-500">You're creating a new Creators.app account.</p>
      <PasswordField placeholder="Create a password" value={pw} error={error}
        onChange={(e) => { setPw(e.target.value); setError('') }}
        onKeyDown={(e) => e.key === 'Enter' && pw && submit()} />
      {!error && <p className="mt-1.5 text-[10px] text-zinc-400">Use 8+ characters with a mix of letters, numbers & symbols.</p>}
      <Button className="mt-4 w-full" disabled={!pw || !!error} onClick={submit}>Create Account</Button>
    </AuthShell>
  )
}
