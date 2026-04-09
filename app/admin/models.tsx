'use client'

import { useState, useEffect } from 'react'
import { Plus, Edit2, Trash2, X, Upload, User } from 'lucide-react'
import { FileUpload } from '../components/FileUpload'

interface ModelCard {
  id: string
  name: string
  height?: number
  weight?: number
  bust?: number
  waist?: number
  hips?: number
  shoeSize?: number
  photos: string[]
  tags?: string
  description?: string
  isActive: number
}

export default function ModelsTab() {
  const [models, setModels] = useState<ModelCard[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingModel, setEditingModel] = useState<ModelCard | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    height: '',
    weight: '',
    bust: '',
    waist: '',
    hips: '',
    shoeSize: '',
    photos: [] as string[],
    tags: '',
    description: ''
  })

  useEffect(() => {
    fetchModels()
  }, [])

  const fetchModels = async () => {
    try {
      const res = await fetch('/api/model-cards')
      const data = await res.json()
      if (data.success) {
        setModels(data.cards)
      }
    } catch (error) {
      console.error('Fetch models error:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const url = editingModel ? `/api/model-cards/${editingModel.id}` : '/api/model-cards'
      const method = editingModel ? 'PUT' : 'POST'
      
      const res = await fetch(url, {
        method,
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        },
        body: JSON.stringify({
          ...formData,
          height: formData.height ? parseInt(formData.height) : null,
          weight: formData.weight ? parseInt(formData.weight) : null,
          bust: formData.bust ? parseInt(formData.bust) : null,
          waist: formData.waist ? parseInt(formData.waist) : null,
          hips: formData.hips ? parseInt(formData.hips) : null,
          shoeSize: formData.shoeSize ? parseInt(formData.shoeSize) : null,
        })
      })
      
      if (res.ok) {
        setShowForm(false)
        setEditingModel(null)
        setFormData({
          name: '',
          height: '',
          weight: '',
          bust: '',
          waist: '',
          hips: '',
          shoeSize: '',
          photos: [],
          tags: '',
          description: ''
        })
        fetchModels()
      }
    } catch (error) {
      console.error('Submit error:', error)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除这个模特吗？')) return
    try {
      await fetch(`/api/model-cards/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('adminToken')}` }
      })
      fetchModels()
    } catch (error) {
      console.error('Delete error:', error)
    }
  }

  const handleEdit = (model: ModelCard) => {
    setEditingModel(model)
    setFormData({
      name: model.name,
      height: model.height?.toString() || '',
      weight: model.weight?.toString() || '',
      bust: model.bust?.toString() || '',
      waist: model.waist?.toString() || '',
      hips: model.hips?.toString() || '',
      shoeSize: model.shoeSize?.toString() || '',
      photos: model.photos || [],
      tags: model.tags || '',
      description: model.description || ''
    })
    setShowForm(true)
  }

  const handlePhotoUpload = (urls: string[]) => {
    setFormData(prev => ({
      ...prev,
      photos: [...prev.photos, ...urls]
    }))
  }

  const removePhoto = (index: number) => {
    setFormData(prev => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index)
    }))
  }

  if (showForm) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="font-semibold text-gray-900 mb-6">
          {editingModel ? '编辑模特' : '添加模特'}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">姓名 *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">身高 (cm)</label>
              <input
                type="number"
                value={formData.height}
                onChange={(e) => setFormData({...formData, height: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="175"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">体重 (kg)</label>
              <input
                type="number"
                value={formData.weight}
                onChange={(e) => setFormData({...formData, weight: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="55"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">鞋码</label>
              <input
                type="number"
                value={formData.shoeSize}
                onChange={(e) => setFormData({...formData, shoeSize: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="38"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">胸围 (cm)</label>
              <input
                type="number"
                value={formData.bust}
                onChange={(e) => setFormData({...formData, bust: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="85"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">腰围 (cm)</label>
              <input
                type="number"
                value={formData.waist}
                onChange={(e) => setFormData({...formData, waist: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="60"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">臀围 (cm)</label>
              <input
                type="number"
                value={formData.hips}
                onChange={(e) => setFormData({...formData, hips: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="88"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">标签</label>
              <input
                type="text"
                value={formData.tags}
                onChange={(e) => setFormData({...formData, tags: e.target.value})}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="甜美, 日系, 御姐"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">个人简介</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              rows={3}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="模特的个人简介、特长、经验等..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">照片</label>
            <FileUpload
              onUpload={handlePhotoUpload}
              multiple={true}
              accept="image/*"
              label="上传照片"
            />
            {formData.photos.length > 0 && (
              <div className="grid grid-cols-4 gap-4 mt-4">
                {formData.photos.map((photo, index) => (
                  <div key={index} className="relative aspect-[3/4] rounded-lg overflow-hidden">
                    <img src={photo} alt={`照片${index + 1}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removePhoto(index)}
                      className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={() => {
                setShowForm(false)
                setEditingModel(null)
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
        <h3 className="font-semibold text-gray-900">模特管理</h3>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
        >
          <Plus className="w-5 h-5 mr-2" /> 添加模特
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
          {models.map((model) => (
            <div key={model.id} className="border rounded-xl overflow-hidden hover:shadow-md transition">
              <div className="aspect-[3/4] bg-gray-100 relative">
                {model.photos && model.photos.length > 0 ? (
                  <img 
                    src={model.photos[0]} 
                    alt={model.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <User className="w-16 h-16" />
                  </div>
                )}
                <div className="absolute top-2 right-2 flex gap-2">
                  <button
                    onClick={() => handleEdit(model)}
                    className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow hover:bg-gray-100"
                  >
                    <Edit2 className="w-4 h-4 text-gray-600" />
                  </button>
                  <button
                    onClick={() => handleDelete(model.id)}
                    className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow hover:bg-gray-100"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              </div>
              <div className="p-4">
                <h4 className="font-semibold text-lg mb-2">{model.name}</h4>
                <div className="flex flex-wrap gap-2 text-sm text-gray-600 mb-2">
                  {model.height && <span>身高: {model.height}cm</span>}
                  {model.weight && <span>体重: {model.weight}kg</span>}
                  {model.shoeSize && <span>鞋码: {model.shoeSize}</span>}
                </div>
                {model.tags && (
                  <div className="flex flex-wrap gap-1">
                    {model.tags.split(',').map((tag, i) => (
                      <span key={i} className="px-2 py-0.5 bg-primary-100 text-primary-700 text-xs rounded">
                        {tag.trim()}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        {models.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            暂无模特数据，点击"添加模特"开始创建
          </div>
        )}
      </div>
    </div>
  )
}
