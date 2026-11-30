import { useState } from 'react'
import { ToastProvider } from './context/ToastContext'
import { useServerStatus } from './hooks/useServerStatus'
import Background from './components/Background'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ServerStatus from './components/ServerStatus'
import DiscordSection from './components/DiscordSection'
import VoteSection from './components/VoteSection'
import Store from './components/Store'
import Footer from './components/Footer'
import JoinModal from './components/JoinModal'
import PurchaseNotice from './components/PurchaseNotice'

function Page() {
  const status = useServerStatus()
  const [joinOpen, setJoinOpen] = useState(false)

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded focus:bg-emerald-400 focus:px-4 focus:py-2 focus:text-black">
        Skip to content
      </a>
      <Background />
      <Navbar />
      <main id="main">
        <Hero status={status} onJoin={() => setJoinOpen(true)} />
        <ServerStatus status={status} />
        <DiscordSection />
        <VoteSection />
        <Store />
      </main>
      <Footer />
      <JoinModal open={joinOpen} onClose={() => setJoinOpen(false)} />
      <PurchaseNotice />
    </>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <Page />
    </ToastProvider>
  )
}
