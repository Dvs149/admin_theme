import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Navbar from './Navbar'
import Footer from './Footer'
import ChatBot from './ChatBot'
import { useSidebar } from '../../context/SidebarContext'
import { cn } from '../../utils/cn'

export default function AdminLayout() {
  const { collapsed } = useSidebar()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Sidebar />
      <Navbar />
      <main className={cn(
        'flex flex-col min-h-screen transition-all duration-300 ease-in-out',
        collapsed ? 'md:ml-[72px]' : 'md:ml-[260px]',
        'pt-16'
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
