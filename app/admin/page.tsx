'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import ScenesTab from './scenes'
import BannersTab from './banners'
import KocTab from './koc'
import ModelsTab from './models'
import { FileUpload } from '../components/FileUpload'
import { 
  LayoutDashboard, 
  Video, 
  ShoppingCart, 
  Settings, 
  LogOut,
  Plus,
  Edit2,
  Trash2,
  Eye,
  Search,
  Menu,
  X,
  User,
  Image,
  Upload,
  Package,
  Check,
  Star
} from 'lucide-react'

export default function AdminPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loginForm, setLoginForm] = useState({ username: '', password: '' })
  const [activeTab, setActiveTab] = useState('dashboard')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [stats, setStats] = useState({ cases: 0, orders: 0, views: 0 })
  const [cases, setCases] = useState([])
  const [orders, setOrders] = useState([])

  useEffect(() => {
    const token = localStorage.getItem('adminToken')
    if (token) {
      setIsAuthenticated(true)
      fetchData()
    }
  }, [])

  const fetchData = async () => {
    try {
      const statsRes = await fetch('/api/admin/stats', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('adminToken')}` }
      })
      const statsData = await statsRes.json()
      setStats(statsData)

      const casesRes = await fetch('/api/cases')
      const casesData = await casesRes.json()
      setCases(casesData.cases || [])

      const ordersRes = await fetch('/api/admin/orders', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('adminToken')}` }
      })
      const ordersData = await ordersRes.json()
      setOrders(ordersData.orders || [])
    } catch (error) {
      console.error('Fetch data error:', error)
    }
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm)
      })
      const data = await res.json()
      if (data.success) {
        localStorage.setItem('adminToken', data.token)
        setIsAuthenticated(true)
        fetchData()
      } else {
        alert('登录失败：' + data.message)
      }
    } catch (error) {
      alert('登录出错')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    setIsAuthenticated(false)
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
          <h1 className="text-2xl font-bold text-center mb-6">后台管理登录</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">用户名</label>
              <input
                type="text"
                value={loginForm.username}
                onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="请输入用户名"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">密码</label>
              <input
                type="password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="请输入密码"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-primary-600 text-white py-2 rounded-lg font-medium hover:bg-primary-700 transition"
            >
              登录
            </button>
          </form>
          <p className="text-center text-sm text-gray-500 mt-4">
            <Link href="/" className="hover:text-primary-600">返回首页</Link>
          </p>
        </div>
      </div>
    )
  }

  const menuItems = [
    { id: 'dashboard', label: '数据概览', icon: LayoutDashboard },
    { id: 'cases', label: '案例管理', icon: Video },
    { id: 'models', label: '模卡管理', icon: User },
    { id: 'scenes', label: '场景管理', icon: Image },
    { id: 'banners', label: '首页轮播', icon: LayoutDashboard },
    { id: 'koc', label: 'KOC代发', icon: Package },
    { id: 'orders', label: '订单管理', icon: ShoppingCart },
    { id: 'settings', label: '系统设置', icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 text-white transform transition-transform lg:translate-x-0 lg:static ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="p-6 flex items-center space-x-3">
          <img src="/images/logo.png" alt="文武传媒" className="w-10 h-10 object-contain" />
          <h1 className="text-xl font-bold">文武传媒后台</h1>
        </div>
        <nav className="px-4 pb-4">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id)
                setIsSidebarOpen(false)
              }}
              className={`w-full flex items-center px-4 py-3 rounded-lg mb-1 transition ${
                activeTab === item.id ? 'bg-primary-600' : 'hover:bg-gray-800'
              }`}
            >
              <item.icon className="w-5 h-5 mr-3" />
              {item.label}
            </button>
          ))}
          <button
            onClick={handleLogout}
            className="w-full flex items-center px-4 py-3 rounded-lg mt-4 text-red-400 hover:bg-gray-800 transition"
          >
            <LogOut className="w-5 h-5 mr-3" />
            退出登录
          </button>
        </nav>
      </aside>

      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <main className="flex-1 min-w-0">
        <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden p-2"
          >
            <Menu className="w-6 h-6" />
          </button>
          <h2 className="text-xl font-semibold">
            {menuItems.find(item => item.id === activeTab)?.label}
          </h2>
          <div className="w-8" />
        </header>

        <div className="p-6">
          {activeTab === 'dashboard' && <DashboardTab stats={stats} />}
          {activeTab === 'cases' && <CasesTab cases={cases} onRefresh={fetchData} />}
          {activeTab === 'models' && <ModelsTab />}
          {activeTab === 'scenes' && <ScenesTab />}
          {activeTab === 'banners' && <BannersTab />}
          {activeTab === 'koc' && <KocTab />}
          {activeTab === 'orders' && <OrdersTab orders={orders} />}
          {activeTab === 'settings' && <SettingsTab />}
        </div>
      </main>
    </div>
  )
}

function DashboardTab({ stats }: { stats: any }) {
  const [visitStats, setVisitStats] = useState({ total: 0, today: { pv: 0, uv: 0 }, daily: [] })

  useEffect(() => {
    fetchVisitStats()
  }, [])

  const fetchVisitStats = async () => {
    try {
      const res = await fetch('/api/admin/stats/visits?days=7', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('adminToken')}` }
      })
      const data = await res.json()
      if (data.success) {
        setVisitStats(data)
      }
    } catch (error) {
      console.error('Fetch visit stats error:', error)
    }
  }

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">案例总数</p>
              <p className="text-3xl font-bold text-gray-900">{stats.cases}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Video className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">订单总数</p>
              <p className="text-3xl font-bold text-gray-900">{stats.orders}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <ShoppingCart className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">今日访问(PV)</p>
              <p className="text-3xl font-bold text-gray-900">{visitStats.today?.pv || 0}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Eye className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">总访问量</p>
              <p className="text-3xl font-bold text-gray-900">{visitStats.total || 0}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Eye className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="font-semibold text-gray-900 mb-4">最近订单</h3>
        <p className="text-gray-500">暂无数据</p>
      </div>
    </div>
  )
}

function CasesTab({ cases, onRefresh }: { cases: any[], onRefresh: () => void }) {
  const [showForm, setShowForm] = useState(false)
  const [editingCase, setEditingCase] = useState<any>(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    clientName: '',
    videoUrl: '',
    coverImage: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const url = editingCase ? `/api/cases/${editingCase.id}` : '/api/cases'
      const method = editingCase ? 'PUT' : 'POST'
      
      const res = await fetch(url, {
        method,
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        },
        body: JSON.stringify(formData)
      })
      
      if (res.ok) {
        setShowForm(false)
        setEditingCase(null)
        setFormData({ title: '', description: '', category: '', clientName: '', videoUrl: '', coverImage: '' })
        onRefresh()
      }
    } catch (error) {
      console.error('Submit error:', error)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除这个案例吗？')) return
    try {
      await fetch(`/api/cases/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('adminToken')}` }
      })
      onRefresh()
    } catch (error) {
      console.error('Delete error:', error)
    }
  }

  const handleEdit = (item: any) => {
    setEditingCase(item)
    setFormData({
      title: item.title,
      description: item.description || '',
      category: item.category || '',
      clientName: item.clientName || '',
      videoUrl: item.videoUrl || '',
      coverImage: item.coverImage || ''
    })
    setShowForm(true)
  }

  if (showForm) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="font-semibold text-gray-900 mb-6">
          {editingCase ? '编辑案例' : '添加案例'}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">案例标题</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">描述</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              rows={3}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">分类</label>
              <input
                type="text"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="如：服装、美妆"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">客户名称</label>
              <input
                type="text"
                value={formData.clientName}
                onChange={(e) => setFormData({...formData, clientName: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">视频文件</label>
            <FileUpload
              onUpload={(urls) => setFormData({...formData, videoUrl: urls[0] || ''})}
              multiple={false}
              accept="video/*"
              label="上传视频"
            />
            {formData.videoUrl && (
              <div className="mt-2">
                <video src={formData.videoUrl} className="w-40 h-24 object-cover rounded-lg" controls />
              </div>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">封面图片</label>
            <FileUpload
              onUpload={(urls) => setFormData({...formData, coverImage: urls[0] || ''})}
              multiple={false}
              accept="image/*"
              label="上传封面"
            />
            {formData.coverImage && (
              <div className="mt-2">
                <img src={formData.coverImage} alt="封面" className="w-40 h-24 object-cover rounded-lg" />
              </div>
            )}
          </div>
          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={() => {
                setShowForm(false)
                setEditingCase(null)
              }}
              className="px-6 py-2 border rounded-lg hover:bg-gray-50"
            >
              取消
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
            >
              保存
            </button>
          </div>
        </form>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="搜索案例..."
            className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
        >
          <Plus className="w-5 h-5 mr-2" /> 添加案例
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">标题</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">分类</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">客户</th>
              <th className="px-6 py-3 text-right text-sm font-medium text-gray-500">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {cases.map((item: any) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">{item.title}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{item.category || '-'}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{item.clientName || '-'}</td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => handleEdit(item)}
                    className="text-blue-600 hover:text-blue-800 mr-3"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {cases.length === 0 && (
          <div className="text-center py-12 text-gray-500">暂无案例数据</div>
        )}
      </div>
    </div>
  )
}

function OrdersTab({ orders }: { orders: any[] }) {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">订单号</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">客户</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">套餐</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">金额</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">状态</th>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">时间</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {orders.map((order: any) => (
            <tr key={order.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 text-sm text-gray-900">{order.id}</td>
              <td className="px-6 py-4 text-sm text-gray-900">{order.customerName}</td>
              <td className="px-6 py-4 text-sm text-gray-500">{order.packageName}</td>
              <td className="px-6 py-4 text-sm text-gray-900">
                {order.price === 0 ? '面议' : `¥${order.price}`}
              </td>
              <td className="px-6 py-4">
                <span className={`px-2 py-1 text-xs rounded-full ${
                  order.status === 'paid' ? 'bg-green-100 text-green-800' :
                  order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {order.status === 'paid' ? '已支付' :
                   order.status === 'pending' ? '待支付' : '已取消'}
                </span>
              </td>
              <td className="px-6 py-4 text-sm text-gray-500">
                {new Date(order.createdAt).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {orders.length === 0 && (
        <div className="text-center py-12 text-gray-500">暂无订单数据</div>
      )}
    </div>
  )
}

function SettingsTab() {
  const [modelPassword, setModelPassword] = useState('')
  const [passwordMsg, setPasswordMsg] = useState('')

  const handlePasswordChange = async () => {
    if (!modelPassword || modelPassword.length < 6) {
      setPasswordMsg('密码至少需要6位')
      return
    }
    try {
      const res = await fetch('/api/model-cards/password', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        },
        body: JSON.stringify({ password: modelPassword })
      })
      if (res.ok) {
        setPasswordMsg('密码修改成功')
        setModelPassword('')
      } else {
        setPasswordMsg('修改失败')
      }
    } catch (error) {
      setPasswordMsg('修改失败')
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="font-semibold text-gray-900 mb-6">系统设置</h3>
      <div className="space-y-6 max-w-2xl">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">网站标题</label>
          <input
            type="text"
            defaultValue="文武传媒"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">联系电话</label>
          <input
            type="text"
            defaultValue="15624226690"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">联系邮箱</label>
          <input
            type="email"
            defaultValue="2870802709@qq.com"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div className="border-t pt-6">
          <h4 className="font-medium text-gray-900 mb-4">模卡访问密码</h4>
          <div className="flex gap-2">
            <input
              type="password"
              value={modelPassword}
              onChange={(e) => setModelPassword(e.target.value)}
              placeholder="输入新密码（至少6位）"
              className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button
              onClick={handlePasswordChange}
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
            >
              修改密码
            </button>
          </div>
          {passwordMsg && (
            <p className={`text-sm mt-2 ${passwordMsg.includes('成功') ? 'text-green-600' : 'text-red-600'}`}>
              {passwordMsg}
            </p>
          )}
          <p className="text-sm text-gray-500 mt-2">默认密码: model123</p>
        </div>

        <button className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
          保存设置
        </button>
      </div>
    </div>
  )
}
