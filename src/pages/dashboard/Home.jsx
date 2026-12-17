const Bar = ({ w = 'w-full', dark }) => <div className={`h-2 rounded ${w} ${dark ? 'bg-sand' : 'bg-zinc-200'}`} />

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl p-8">
      <h1 className="text-xl font-semibold">Good afternoon, Aanya</h1>
      <p className="mb-5 mt-1 text-xs text-zinc-500">Here's what's happening with your page today.</p>
      <div className="grid grid-cols-4 gap-3">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="space-y-2 rounded-xl border p-4"><Bar w="w-16" dark /><Bar w="w-10" /></div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {[0, 1].map((i) => (
          <div key={i} className="h-72 space-y-2 rounded-xl border p-4">
            <Bar w="w-2/3" dark /><Bar w="w-1/2" /><Bar /><Bar /><Bar w="w-3/4" />
          </div>
        ))}
      </div>
    </div>
  )
}