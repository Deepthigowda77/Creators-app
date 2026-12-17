import { Button } from './ui'

export default function Landing({ onSignIn, onJoin, blurred = false }) {
  return (
    <div className={blurred ? 'pointer-events-none select-none blur-[6px]' : ''}>
      <header className="flex h-14 items-center justify-between bg-zinc-100 px-8">
        <div className="h-6 w-28 bg-zinc-300" />
        <nav className="flex gap-6 text-xs text-zinc-600">
          {['Nav 1', 'Nav 2', 'Nav 3', 'Nav 4'].map((n) => <span key={n}>{n}</span>)}
        </nav>
        <div className="flex items-center gap-4">
          <button onClick={onSignIn} className="text-xs font-medium">Sign In</button>
          <Button onClick={onJoin} className="h-8 px-3 text-xs">Join as a Creator</Button>
        </div>
      </header>

      <main className="mx-auto flex max-w-3xl flex-col items-center px-6 pt-24 pb-24 text-center">
        <p className="text-[10px] uppercase tracking-widest text-zinc-500">Placeholder eyebrow text</p>
        <h1 className="mt-4 text-4xl font-bold">Lo-Fi Dummy Headline Goes Here</h1>
        <p className="mt-4 max-w-md text-sm text-zinc-500">
          Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until content is finalized.
        </p>
        <div className="mt-5 flex gap-3">
          <Button onClick={onJoin} className="h-9 bg-zinc-700 text-xs">Get Started</Button>
          <Button variant="ghost" className="h-9 text-xs">Learn More</Button>
        </div>
        <div className="mt-8 flex h-72 w-full items-center justify-center bg-zinc-200 text-xs text-zinc-500">IMAGE PLACEHOLDER</div>
      </main>
    </div>
  )
}
