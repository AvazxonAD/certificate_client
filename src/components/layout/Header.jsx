import { User, LogOut } from 'lucide-react'
import { Button } from '@/components/ui'
import { useAuth } from '@/contexts/AuthContext'
import { APP_NAME } from '@/constants'

export function Header() {
  const { logout } = useAuth()

  const handleLogout = () => {
    logout()
  }

  return (
    <header className="border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-primary-600">
              {APP_NAME}
            </h1>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <span className="text-gray-700">
              Bosh Sahifa
            </span>
            <span className="text-gray-500 cursor-pointer hover:text-gray-700 transition-colors">
              Sertifikatlar
            </span>
            <span className="text-gray-500 cursor-pointer hover:text-gray-700 transition-colors">
              Foydalanuvchilar
            </span>
            <span className="text-gray-500 cursor-pointer hover:text-gray-700 transition-colors">
              Sozlamalar
            </span>
          </nav>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              <User className="h-4 w-4 mr-2" />
              Admin
            </Button>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Chiqish
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}