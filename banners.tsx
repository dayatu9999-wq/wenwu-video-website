'use client'

import { useState, useEffect } from 'react'
import { Plus, Edit2, Trash2, Search } from 'lucide-react'

export default function BannersTab() {
  const [banners, setBanners] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingBanner, setEditingBanner] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    image: '',
    link: '',
    sortOrder: 0,
    isActive: 1
  })

  useEffect(() => {
    fetchBanners()
  }, [])

  const fetchBanners = async () => {
    try {
      const res = await fetch('/api/banners')
      const data = await res.json()
      if (data.success) {
        setBanners(data.banners || [])
      }
    } catch (error) {
      console.error('Fetch banners error:', error)
    }
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">轮播图管理</h2>
      <p className="text-gray-500">功能开发中...</p>
    </div>
  )
}