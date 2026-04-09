'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { Menu, X, Play, ChevronLeft, Share2, Heart, Eye } from 'lucide-react'

export default function CaseDetailPage() {
  const params = useParams()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [caseData, setCaseData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [relatedCases, setRelatedCases] = useState([])

  useEffect(() => {
    if (params.id) {
      fetchCaseDetail()
    }
  }, [params.id])

  const fetchCaseDetail = async () => {
    try {
      const res = await fetch(`/api/cases/${params.id}`)
      const data = await res.json()
      if (data.success) {
        setCaseData(data.case)
        fetchRelatedCases(data.case.category)
      }
    } catch (error) {
      console.error('Fetch error:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchRelatedCases = async (category: string) => {
    try {
      const res = await fetch(`/api/cases?category=${category}&limit=4`)
      const data = await res.json()
      setRelatedCases(data.cases?.filter((c: any) => c.id !== params.id) || [])
    } catch (error) {
      console.error('Fetch related error:', error)
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500">加载中...</div>
      </main>
    )
  }

  if (!caseData) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">案例不存在</h1>
          <Link href="/cases" className="text-primary-600 hover:underline">
            返回案例列表
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <img src="/images/logo.png" alt="文武传媒" className="w-10 h-10 object-contain" />
              <span className="text-xl font-bold text-gray-900">文武传媒</span>
            </Link>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-primary-600 transition">首页</Link>
              <Link href="/cases" className="text-primary-600 font-medium">案例展示</Link>
              <Link href="/koc" className="text-gray-700 hover:text-primary-600 transition">KOC代发</Link>
              <Link href="/about" className="text-gray-700 hover:text-primary-600 transition">关于我们</Link>
              <Link href="/contact" className="text-gray-700 hover:text-primary-600 transition">联系我们</Link>
              <Link href="/order" className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition">
                立即下单
              </Link>
            </div>

            <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-2 space-y-1">
              <Link href="/" className="block py-2 text-gray-700">首页</Link>
              <Link href="/cases" className="block py-2 text-primary-600 font-medium">案例展示</Link>
              <Link href="/koc" className="block py-2 text-gray-700">KOC代发</Link>
              <Link href="/about" className="block py-2 text-gray-700">关于我们</Link>
              <Link href="/contact" className="block py-2 text-gray-700">联系我们</Link>
              <Link href="/order" className="block py-2 text-primary-600 font-medium">立即下单</Link>
            </div>
          </div>
        )}
      </nav>

      <div className="pt-20 pb-4 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/cases" className="inline-flex items-center text-gray-600 hover:text-primary-600 transition">
            <ChevronLeft className="w-5 h-5 mr-1" /> 返回案例列表
          </Link>
        </div>
      </div>

      <section className="bg-black">
        <div className="max-w-5xl mx-auto">
          <div className="aspect-video">
            {caseData.videoUrl ? (
              <video
                src={caseData.videoUrl}
                poster={caseData.coverImage}
                controls
                className="w-full h-full"
                preload="metadata"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white">
                <div className="text-center">
                  <Play className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p>视频暂不可用</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                {caseData.category && (
                  <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm">
                    {caseData.category}
                  </span>
                )}
                <span className="text-gray-500 text-sm flex items-center">
                  <Eye className="w-4 h-4 mr-1" /> {caseData.views || 0} 次观看
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">{caseData.title}</h1>
              {caseData.clientName && (
                <p className="text-gray-600">客户：{caseData.clientName}</p>
              )}
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center px-4 py-2 border rounded-lg hover:bg-gray-50 transition">
                <Heart className="w-5 h-5 mr-2" /> 收藏
              </button>
              <button className="flex items-center px-4 py-2 border rounded-lg hover:bg-gray-50 transition">
                <Share2 className="w-5 h-5 mr-2" /> 分享
              </button>
            </div>
          </div>

          {caseData.description && (
            <div className="mt-6 pt-6 border-t">
              <h3 className="font-semibold text-gray-900 mb-3">案例介绍</h3>
              <p className="text-gray-600 leading-relaxed">{caseData.description}</p>
            </div>
          )}
        </div>
      </section>

      {relatedCases.length > 0 && (
        <section className="py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">相关案例</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedCases.map((item: any) => (
                <Link key={item.id} href={`/cases/${item.id}`}>
                  <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition group">
                    <div className="relative aspect-video bg-gray-100">
                      {item.coverImage ? (
                        <img src={item.coverImage} alt={item.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300" />
                      )}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition flex items-center justify-center">
                        <Play className="w-10 h-10 text-white opacity-0 group-hover:opacity-100 transition" />
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-medium text-gray-900 line-clamp-1">{item.title}</h3>
                      <p className="text-sm text-gray-500 mt-1">{item.clientName}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary-600 rounded-2xl p-8 text-center text-white">
            <h2 className="text-2xl font-bold mb-4">想要类似的视频作品？</h2>
            <p className="text-primary-100 mb-6">联系我们，获取专属定制方案和报价</p>
            <Link
              href="/order"
              className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition"
            >
              立即咨询
            </Link>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2024 文武传媒. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
