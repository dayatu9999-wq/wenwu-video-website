'use client'

import { useState, useEffect } from 'react'
import { Plus, Edit2, Trash2, Search, X } from 'lucide-react'

export default function ScenesTab() {
  const [scenes, setScenes] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingScene, setEditingScene] = useState<any>(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    images: [] as string[],
    isActive: 1
  })

  useEffect(() => {
    fetchScenes()
  }, [])

  const fetchScenes = async () => {
    try {
      const res = await fetch('/api/scenes')
      const data = await res.json()
      if (data.success) {
        setScenes(data.scenes || [])
      }
    } catch (error) {
      console.error('Fetch scenes error:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const url = editingScene ? `/api/scenes/${editingScene.id}` : '/api/scenes'
      const method = editingScene ? 'PUT' : 'POST'
      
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
        setEditingScene(null)
        setFormData({ name: '', description: '', category: '', images: [], isActive: 1 })
        fetchScenes()
      }
    } catch (error) {
      console.error('Submit error:', error)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除这个场景吗？')) return
    try {
      await fetch(`/api/scenes/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('adminToken')}` }
      })
      fetchScenes()
    } catch (error) {
      console.error('Delete error:', error)
    }
  }

  if (showForm) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="font-semibold text-gray-900 mb-6">
          {editingScene ? '编辑场景' : '添加场景'}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">场景名称 *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">分类</label>
            <input
              type="text"
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="如：家居、办公、商业"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">描述</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              rows={3}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">图片链接（用逗号分隔）</label>
            <textarea
              value={formData.images.join(',')}
              onChange={(e) => setFormData({...formData, images: e.target.value.split(',').filter(Boolean)})}
              rows={2}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="http://..."
            />
          </div>
          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={() => {
                setShowForm(false)
                setEditingScene(null)
              }}
              className="px-6 py-2 border rounded-lg hover:bg-gray-50"
            >
              取消
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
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
            placeholder="搜索场景..."
            className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
        >
          <Plus className="w-5 h-5 mr-2" /> 添加场景
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">场景名称</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">分类</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">状态</th>
              <th className="px-6 py-3 text-right text-sm font-medium text-gray-500">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {scenes.map((scene: any) => (
              <tr key={scene.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">{scene.name}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{scene.category || '-'}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    scene.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {scene.isActive ? '启用' : '禁用'}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => {
                      setEditingScene(scene)
                      setFormData({
                        name: scene.name,
                        description: scene.description || '',
                        category: scene.category || '',
                        images: scene.images || [],
                        isActive: scene.isActive
                      })
                      setShowForm(true)
                    }}
                    className="text-blue-600 hover:text-blue-800 mr-3"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(scene.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {scenes.length === 0 && (
          <div className="text-center py-12 text-gray-500">暂无场景数据</div>
        )}
      </div>
    </div>
  )
}
