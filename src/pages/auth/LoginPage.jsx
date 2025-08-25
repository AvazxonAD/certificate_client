import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Input, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui'
import { useAuth } from '@/contexts/AuthContext'
import { ROUTES } from '@/constants'
import { LogIn } from 'lucide-react'

export function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const result = await login(formData.username, formData.password)
      if (result.success) {
        navigate(ROUTES.MAIN)
      } else {
        setError(result.error)
      }
    } catch (error) {
      setError('Tizimda xatolik yuz berdi')
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (error) setError('')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <LogIn className="mx-auto h-12 w-12 text-primary-600" />
          <h2 className="mt-6 text-3xl font-bold text-gray-900">
            Tizimga Kirish
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Sertifikat boshqaruv tizimi
          </p>
        </div>
        
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-xl">Kirish Ma'lumotlari</CardTitle>
            <CardDescription>
              Foydalanuvchi nomi va parolingizni kiriting
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                  {error}
                </div>
              )}
              
              <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded text-sm">
                <p><strong>Test uchun:</strong></p>
                <p>Foydalanuvchi: <code>admin</code></p>
                <p>Parol: <code>123</code></p>
              </div>
              
              <Input
                label="Foydalanuvchi Nomi"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="admin"
                required
              />
              
              <Input
                label="Parol"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="123"
                required
              />
              
              <Button
                type="submit"
                className="w-full"
                isLoading={isLoading}
              >
                <LogIn className="w-4 h-4 mr-2" />
                Kirish
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}