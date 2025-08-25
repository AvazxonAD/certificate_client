import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui'
import { Layout } from '@/components/layout'
import { Plus, FileText, Award, Calendar, Users, Settings } from 'lucide-react'

export function MainPage() {
  const stats = [
    {
      title: 'Jami Sertifikatlar',
      value: '12',
      description: 'Bu oyda 2 ta yangi',
      icon: FileText,
    },
    {
      title: 'Faol Sertifikatlar',
      value: '10',
      description: '2 tasi tez orada tugaydi',
      icon: Award,
    },
    {
      title: 'Muddati O\'tgan',
      value: '2',
      description: 'Yangilash kerak',
      icon: Calendar,
    },
    {
      title: 'Foydalanuvchilar',
      value: '25',
      description: '5 ta yangi',
      icon: Users,
    },
  ]

  const recentActivities = [
    {
      id: '1',
      title: 'AWS Solutions Architect sertifikati qo\'shildi',
      user: 'Ahmad Karimov',
      time: '2 soat oldin',
      type: 'create',
    },
    {
      id: '2',
      title: 'React Developer sertifikati tasdiqlandi',
      user: 'Laylo Tosheva',
      time: '4 soat oldin',
      type: 'approve',
    },
    {
      id: '3',
      title: 'Loyiha Boshqaruv sertifikatining muddati tugadi',
      user: 'Sardor Nabiev',
      time: '1 kun oldin',
      type: 'expire',
    },
  ]

  const getActivityIcon = (type) => {
    switch (type) {
      case 'create': return <Plus className="w-4 h-4 text-green-600" />
      case 'approve': return <Award className="w-4 h-4 text-blue-600" />
      case 'expire': return <Calendar className="w-4 h-4 text-red-600" />
      default: return <FileText className="w-4 h-4 text-gray-600" />
    }
  }

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Bosh Sahifa</h1>
            <p className="text-gray-600 mt-1">Sertifikat tizimi boshqaruv paneli</p>
          </div>
          <div className="flex space-x-3">
            <Button variant="outline">
              <Settings className="w-4 h-4 mr-2" />
              Sozlamalar
            </Button>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Yangi Sertifikat
            </Button>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <Card key={stat.title} className="hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <stat.icon className="h-5 w-5 text-gray-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-gray-600">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activities */}
          <Card>
            <CardHeader>
              <CardTitle>So'nggi Faollik</CardTitle>
              <CardDescription>
                Tizimda so'nggi o'zgarishlar
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-start space-x-3 p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex-shrink-0 mt-1">
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium">{activity.title}</p>
                      <p className="text-sm text-gray-600">{activity.user}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Tez Amallar</CardTitle>
              <CardDescription>
                Ko'p ishlatiladigan funksiyalar
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button className="w-full justify-start" variant="outline">
                <Plus className="w-4 h-4 mr-2" />
                Yangi Sertifikat Qo'shish
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Users className="w-4 h-4 mr-2" />
                Foydalanuvchilarni Boshqarish
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <FileText className="w-4 h-4 mr-2" />
                Sertifikatlar Ro'yxati
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Award className="w-4 h-4 mr-2" />
                Tasdiqlash Kutayotganlar
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Calendar className="w-4 h-4 mr-2" />
                Muddati Tugaydigan Sertifikatlar
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  )
}