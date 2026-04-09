'use client'

import { useState, useEffect } from 'react'
import { Plus, Edit2, Trash2, Search, Users, TrendingUp, MessageCircle, Calendar } from 'lucide-react'

interface KocService {
  id: string
  title: string
  subtitle: string
  description: string
  icon: string
  features: string[]
  stats: string
  sortOrder: number
  isActive: number
}

const iconOptions = [
  { value: 'users', label: '用户/达人', icon: Users },
  { value: 'trending', label: '趋势/投放', icon: TrendingUp },
  { value: 'message', label: '消息/种草', icon: MessageCircle },
  { value: 'calendar', label: '日历/活动', icon: Calendar },
]

export default function KocTab() {
  const [services, setServices] = useState<KocService[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingItem, setEditingItem] = useState<KocService | null>(null)
  const [formData, setFormData] = useState<any>({
    title: '',
    subtitle: '',
    description: '',
    icon: 'trending',
    features: [],
    stats: '',
    sortOrder: 0,
    isActive: 1
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('adminToken')
      const res = await fetch('/api/admin/koc-services', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      const data = await res.json()
      if (data.success) {
        setServices(data.services)
      }
    } catch (error) {
      console.error('Fetch error:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem('adminToken')
      const url = editingItem 
        ? `/api/admin/koc-services/${editingItem.id}`
        : '/api/admin/koc-services'
      const method = editingItem ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      })

      if (res.ok) {
        setShowForm(false)
        setEditingItem(null)
        setFormData({
          title: '',
          subtitle: '',
          description: '',
          icon: 'trending',
          features: [],
          stats: '',
          sortOrder: 0,
          isActive: 1
        })
        fetchData()
      }
    } catch (error) {
      console.error('Submit error:', error)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除吗？')) return
    try {
      const token = localStorage.getItem('adminToken')
      const res = await fetch(`/api/admin/koc-services/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      })
      if (res.ok) {
        fetchData()
      }
    } catch (error) {
      console.error('Delete error:', error)
    }
  }

  const handleEdit = (item: KocService) => {
    setEditingItem(item)
    setFormData({
      title: item.title,
      subtitle: item.subtitle || '',
      description: item.description,
      icon: item.icon || 'trending',
      features: item.features || [],
      stats: item.stats || '',
      sortOrder: item.sortOrder,
      isActive: item.isActive
    })
    setShowForm(true)
  }

  const addFeature = () => {
    setFormData({
      ...formData,
      features: [...(formData.features || []), '']
    })
  }

  const updateFeature = (index: number, value: string) => {
    const newFeatures = [...(formData.features || [])]
    newFeatures[index] = value
    setFormData({ ...formData, features: newFeatures })
  }

  const removeFeature = (index: number) => {
    const newFeatures = (formData.features || []).filter((_: any, i: number) => i !== index)
    setFormData({ ...formData, features: newFeatures })
  }

  if (showForm) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="font-semibold text-gray-900 mb-6">
          {editingItem ? '编辑' : '添加'}KOC服务
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">服务标题 *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="如：逛逛代运营"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">副标题</label>
            <input
              type="text"
              value={formData.subtitle}
              onChange={(e) => setFormData({...formData, subtitle: e.target.value})}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="如：专业团队运营"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">服务描述 *</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              rows={3}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="如：5年商家账号运营经验..."
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">图标</label>
            <div className="flex gap-4">
              {iconOptions.map((option) => (
                <label
                  key={option.value}
                  className={`flex flex-col items-center p-3 rounded-lg border cursor-pointer transition ${
                    formData.icon === option.value 
                      ? 'border-primary-500 bg-primary-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="icon"
                    value={option.value}
                    checked={formData.icon === option.value}
                    onChange={(e) => setFormData({...formData, icon: e.target.value})}
                    className="hidden"
                  />
                  <option.icon className="w-6 h-6 text-gray-600 mb-1" />
                  <span className="text-xs text-gray-500">{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">标签/数据展示</label>
            <input
              type="text"
              value={formData.stats}
              onChange={(e) => setFormData({...formData, stats: e.target.value})}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="如：2000+达人资源"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">服务特性</label>
            {formData.features?.map((feature: string, index: number) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={feature}
                  onChange={(e) => updateFeature(index, e.target.value)}
                  className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="如：账号定位、人群分析"
                />
                <button
                  type="button"
                  onClick={() => removeFeature(index)}
                  className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg"
                >
                  删除
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addFeature}
              className="text-primary-600 hover:text-primary-700 text-sm"
            >
              + 添加特性
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">排序</label>
            <input
              type="number"
              value={formData.sortOrder}
              onChange={(e) => setFormData({...formData, sortOrder: parseInt(e.target.value) || 0})}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="数字越小越靠前"
            />
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="isActive"
              checked={formData.isActive !== 0}
              onChange={(e) => setFormData({...formData, isActive: e.target.checked ? 1 : 0})}
              className="w-4 h-4 text-primary-600 rounded"
            />
            <label htmlFor="isActive" className="ml-2 text-sm text-gray-700">启用</label>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={() => {
                setShowForm(false)
                setEditingItem(null)
                setFormData({
                  title: '',
                  subtitle: '',
                  description: '',
                  icon: 'trending',
                  features: [],
                  stats: '',
                  sortOrder: 0,
                  isActive: 1
                })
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
            placeholder="搜索服务..."
            className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <button
          onClick={() => {
            setEditingItem(null)
            setFormData({
              title: '',
              subtitle: '',
              description: '',
              icon: 'trending',
              features: [],
              stats: '',
              sortOrder: 0,
              isActive: 1
            })
            setShowForm(true)
          }}
          className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
        >
          <Plus className="w-5 h-5 mr-2" /> 添加服务
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => {
          const IconComponent = iconOptions.find(i => i.value === service.icon)?.icon || TrendingUp
          return (
            <div 
              key={service.id} 
              className="bg-white rounded-xl shadow-sm p-6 relative"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-3">
                    <IconComponent className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{service.title}</h3>
                    {service.stats && (
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">
                        {service.stats}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(service)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(service.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {service.description}
              </p>
              
              {service.features && service.features.length > 0 && (
                <div className="mb-4">
                  <p className="text-xs text-gray-500 mb-1">服务特性：</p>
                  <div className="flex flex-wrap gap-1">
                    {service.features.slice(0, 3).map((feature, idx) => (
                      <span key={idx} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {feature}
                      </span>
                    ))}
                    {service.features.length > 3 && (
                      <span className="text-xs text-gray-400">+{service.features.length - 3}</span>
                    )}
                  </div>
                </div>
              )}
              
              <div className="flex items-center justify-between pt-4 border-t">
                <span className={`px-2 py-1 text-xs rounded-full ${
                  service.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {service.isActive ? '启用' : '禁用'}
                </span>
                <span className="text-xs text-gray-400">排序: {service.sortOrder}</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
