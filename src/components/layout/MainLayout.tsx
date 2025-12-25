import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { useAppStore } from '@/stores/appStore'
import { cn } from '@/lib/utils'

export function MainLayout() {
  const { sidebarOpen } = useAppStore()

  return (
    <div className="min-h-screen mesh-bg">
      <Sidebar />
      <main
        className={cn(
          'min-h-screen transition-all duration-300 ease-out',
          sidebarOpen ? 'ml-64' : 'ml-[72px]'
        )}
      >
        <Outlet />
      </main>
    </div>
  )
}

