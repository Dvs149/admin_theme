import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import Footer from './Footer'
import ChatBot from './ChatBot'
import { useSidebar } from '../../context/SidebarContext'
import { cn } from '../../utils/cn'

const BASE = '/v3'

// Version 3 — Premium Glassmorphism shell.
// Reuses the exact V1 Sidebar / Navbar / Footer / ChatBot (so all functionality,
// nav, search, notifications, profile, theme, chatbot are identical) but mounts
// them under the /v3 basePath and inside `.v3-scope`, which the glass theme layer
// in index.css reskins into frosted-glass surfaces. Forces dark while mounted.
export default function AdminLayoutV3() {
  const { collapsed } = useSidebar()

  useEffect(() => {
    const root = document.documentElement
    const had = root.classList.contains('dark')
    root.classList.add('dark')
    return () => { if (!had) root.classList.remove('dark') }
  }, [])

  return (
    <div className="v3-scope min-h-screen">
      <Sidebar basePath={BASE} />
      <Navbar basePath={BASE} switcherVariant="v3" />
      <main className={cn(
        'relative z-[1] flex flex-col min-h-screen transition-all duration-300 ease-in-out',
        collapsed ? 'md:ml-[104px]' : 'md:ml-[292px]',
        'pt-[92px] pr-0 md:pr-5'
      )}>
        <div className="flex-1 p-4 sm:p-6 max-w-[1600px] w-full mx-auto">
          <Outlet />
        </div>
        <Footer />
      </main>
      <ChatBot />
    </div>
  )
}
