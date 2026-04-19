'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Users, TrendingUp, MessageCircle, Calendar, ArrowRight } from 'lucide-react'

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

export default function KocPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [services, setServices] = useState<KocService[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const res = await fetch('/api/koc-services')
      const data = await res.json()
      if (data.success) {
        setServices(data.services)
      }
    } catch (error) {
      console.error('Fetch error:', error)
    } finally {
      setLoading(false)
    }
  }

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'users': return <Users className="w-8 h-8" />
      case 'trending': return <TrendingUp className="w-8 h-8" />
      case 'message': return <MessageCircle className="w-8 h-8" />
      case 'calendar': return <Calendar className="w-8 h-8" />
      default: return <TrendingUp className="w-8 h-8" />
    }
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
              <Link href="/cases" className="text-gray-700 hover:text-primary-600 transition">案例展示</Link>
              <Link href="/koc" className="text-primary-600 font-medium">KOC代发</Link>
              <Link href="/content-commerce" className="text-gray-700 hover:text-primary-600 transition">内容电商</Link>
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
              <Link href="/cases" className="block py-2 text-gray-700">案例展示</Link>
              <Link href="/koc" className="block py-2 text-primary-600 font-medium">KOC代发</Link>
              <Link href="/content-commerce" className="block py-2 text-gray-700">内容电商</Link>
              <Link href="/about" className="block py-2 text-gray-700">关于我们</Link>
              <Link href="/contact" className="block py-2 text-gray-700">联系我们</Link>
              <Link href="/order" className="block py-2 text-primary-600 font-medium">立即下单</Link>
            </div>
          </div>
        )}
      </nav>

      <section className="pt-24 pb-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-primary-600">首页</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">KOC达人代发</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">KOC达人代发服务</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            海量达人资源，精准匹配投放，助力品牌快速种草，提升转化效果
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="text-center py-12 text-gray-500">加载中...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, index) => (
                <div
                  key={service.id}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition group"
                >
                  <div className="h-48 relative overflow-hidden">
                    <img 
                      src={`/images/koc${(index % 4) + 1}.jpg`}
                      alt={service.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute top-4 left-4">
                      <span className="bg-blue-500 text-white text-xs px-3 py-1.5 rounded-full font-medium">
                        {service.stats}
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl font-bold text-white mb-1">{service.title}</h3>
                      <p className="text-white/80 text-sm">{service.subtitle}</p>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="w-12 h-1 bg-primary-500 mb-4 rounded-full"></div>
                    
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {service.description}
                    </p>
                    
                    <ul className="space-y-2 mb-6">
                      {service.features?.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="flex items-start text-sm text-gray-500">
                          <span className="w-1.5 h-1.5 bg-primary-400 rounded-full mr-2 mt-1.5 flex-shrink-0"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <Link
                      href="/contact"
                      className="inline-flex items-center text-primary-600 text-sm font-medium hover:text-primary-700"
                    >
                      了解详情 <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-12 text-center">为什么选择我们</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">海量达人资源</h3>
              <p className="text-gray-600 text-sm">覆盖各垂类达人，精准匹配品牌调性</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">数据驱动投放</h3>
              <p className="text-gray-600 text-sm">智能分析投放效果，持续优化ROI</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">一站式服务</h3>
              <p className="text-gray-600 text-sm">从达人匹配到内容审核全程跟进</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary-600 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">开启KOC投放之旅</h2>
            <p className="text-primary-100 mb-8 max-w-2xl mx-auto">
              专业团队为您定制投放方案，让每一分预算都产生价值
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center bg-white text-primary-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition"
            >
              立即咨询 <ArrowRight className="w-5 h-5 ml-2" />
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
