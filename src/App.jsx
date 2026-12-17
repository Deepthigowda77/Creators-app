import { useRef, useState } from 'react'
import Landing from './components/Landing'
import { Toast, CallNotice } from './components/Toast'
import SignIn from './pages/auth/SignIn'
import LoginPassword from './pages/auth/LoginPassword'
import CreatePassword from './pages/auth/CreatePassword'
import ForgotPassword from './pages/auth/ForgotPassword'
import OtpVerify from './pages/auth/OtpVerify'
import Profile from './pages/onboarding/Profile'
import Website from './pages/onboarding/Website'
import DashboardLayout from './pages/dashboard/DashboardLayout'
import Home from './pages/dashboard/Home'
import BookingsIntro from './pages/dashboard/BookingsIntro'
import Bookings from './pages/dashboard/Bookings'
import Availability from './pages/dashboard/Availability'
import { MOCK } from './lib/validators'
import { initialRequests, initialUpcoming } from './lib/mockData'

const DASH = ['home', 'intro', 'bookings', 'availability']

export default function App() {
  const [screen, setScreen] = useState('landing')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [profile, setProfile] = useState(null)
  const [signInMode, setSignInMode] = useState('email')

  // dashboard state
  const [setupDone, setSetupDone] = useState(false)
  const [requests, setRequests] = useState(initialRequests)
  const [upcoming, setUpcoming] = useState(initialUpcoming)
  const [callState, setCallState] = useState('idle') // idle | soon | live
  const [noticeHidden, setNoticeHidden] = useState(false)
  const [toastMsg, setToastMsg] = useState(null)
  const guardRef = useRef(null) // Availability registers "unsaved changes" check here

  const go = setScreen
  const nav = (to) => { if (guardRef.current?.(() => go(to))) return; go(to) }
  const openSignIn = () => { setSignInMode('email'); go('signin') }
  const closeAuth = () => go('landing')
  const toast = (t) => setToastMsg({ ...t })
  const setCall = (s) => { setCallState(s); setNoticeHidden(false) }

  if (DASH.includes(screen)) {
    const onNav = (id) => {
      if (id === 'home') nav('home')
      if (id === 'bookings') nav(setupDone ? 'bookings' : 'intro')
    }
    return (
      <>
        <DashboardLayout active={screen === 'home' ? 'home' : 'bookings'} profile={profile} onNav={onNav}>
          {screen === 'home' && <Home />}
          {screen === 'intro' && <BookingsIntro onSetup={() => go('availability')} />}
          {screen === 'bookings' && (
            <Bookings requests={requests} setRequests={setRequests} upcoming={upcoming} setUpcoming={setUpcoming}
              callState={callState} toast={toast} onManage={() => go('availability')} />
          )}
          {screen === 'availability' && (
            <Availability username={profile?.username} notify={toast}
              registerGuard={(fn) => (guardRef.current = fn)}
              onSaved={() => setSetupDone(true)}
              onBack={() => go(setupDone ? 'bookings' : 'intro')} />
          )}
        </DashboardLayout>

        {callState !== 'idle' && !noticeHidden && (
          <CallNotice state={callState} onDismiss={() => setNoticeHidden(true)}
            onRemind={() => { setNoticeHidden(true); setTimeout(() => setNoticeHidden(false), 5000) }}
            onJoin={() => { setNoticeHidden(true); toast({ text: 'Opening call lobby…' }) }} />
        )}
        <Toast toast={toastMsg} onClose={() => setToastMsg(null)} />

        {/* Demo helper: simulate the call states from the designs */}
        <div className="fixed bottom-3 left-64 z-50 flex items-center gap-1 rounded-lg bg-zinc-900 p-1.5 text-[10px] text-white">
          <span className="px-1 text-zinc-400">Demo call:</span>
          {[['idle', 'Not yet'], ['soon', '10 min before'], ['live', 'Started']].map(([s, l]) => (
            <button key={s} onClick={() => setCall(s)} className={`rounded px-2 py-1 ${callState === s ? 'bg-white text-ink' : 'hover:bg-zinc-700'}`}>{l}</button>
          ))}
        </div>
      </>
    )
  }

  switch (screen) {
    case 'landing':
      return <Landing onSignIn={openSignIn} onJoin={openSignIn} />
    case 'signin':
      return (
        <SignIn key={signInMode} initialMode={signInMode}
          onEmail={(e) => { setEmail(e); go(MOCK.isExistingEmail(e) ? 'login' : 'create') }}
          onPhone={(p) => { setPhone(p); go('otp') }}
          onSocial={() => go('profile')} onClose={closeAuth}/>
      )
    case 'login':
      return <LoginPassword email={email} onBack={openSignIn} onForgot={() => go('forgot')}
        onSuccess={() => { setSetupDone(true); go('bookings') }} />
    case 'create':
      return <CreatePassword email={email} onBack={openSignIn} onSuccess={() => go('profile')} />
    case 'forgot':
      return <ForgotPassword email={email} onBack={() => go('login')} onDone={() => go('login')} />
    case 'otp':
      return <OtpVerify phone={phone} onBack={() => { setSignInMode('phone'); go('signin') }} onSuccess={() => go('profile')} />
    case 'profile':
      return <Profile onSuccess={(p) => { setProfile(p); go('website') }} onClose={closeAuth}/>
    case 'website':
      return <Website profile={profile} onContinue={() => go('intro')} />
    default:
      return null
  }
}