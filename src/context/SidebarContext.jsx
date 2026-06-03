import { createContext, useContext, useState, useEffect } from 'react'

const SidebarContext = createContext(null)

export function SidebarProvider({ children }) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [expandedItems, setExpandedItems] = useState([])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setMobileOpen(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const toggleCollapsed = () => setCollapsed(c => !c)
  const toggleMobile = () => setMobileOpen(o => !o)
  const closeMobile = () => setMobileOpen(false)

  const toggleExpanded = (key) => {
    setExpandedItems(prev =>
      prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]
    )
  }

  const isExpanded = (key) => expandedItems.includes(key)

  return (
    <SidebarContext.Provider value={{
      collapsed, toggleCollapsed,
      mobileOpen, toggleMobile, closeMobile,
      expandedItems, toggleExpanded, isExpanded
    }}>
      {children}
    </SidebarContext.Provider>
  )
}

export const useSidebar = () => {
  const ctx = useContext(SidebarContext)
  if (!ctx) throw new Error('useSidebar must be used within SidebarProvider')
  return ctx
}
