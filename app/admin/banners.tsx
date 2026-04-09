'use client'

import { useState, useEffect } from 'react'
import { Plus, Edit2, Trash2, Search } from 'lucide-react'

export default function BannersTab() {
  const [banners, setBanners] = useState([])

  useEffect(() => {
    fetch('/api/banners')
      .then(res => res.json())
      .then(data => {
        if (data.success) setBanners(data.banners || [])
      })
  }, [])

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">轮播图管理</h2>
      <p className="text-gray-500">共有 {banners.length} 个轮播图</p>
    </div>
  )
}
