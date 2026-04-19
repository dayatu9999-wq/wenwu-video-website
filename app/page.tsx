'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Play, ShoppingBag, Phone, ChevronRight, Star, ExternalLink } from 'lucide-react'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [cases, setCases] = useState([])
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      title: '专业电商视频制作',
      subtitle: '助力您的店铺销量翻倍',
      image: '/images/banner1.jpg'
    },
    {
      title: '高品质视觉呈现',
      subtitle: '让产品更具吸引力',
      image: '/images/banner2.jpg'
    },
    {
      title: 'KOC达人代发',
      subtitle: '海量达人资源精准投放',
      image: '/images/banner3.jpg'
    }
  ]

  useEffect(() => {
    fetch('/api/cases?limit=6')
      .then(res => res.json())
      .then(data => setCases(data.cases || []))
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <main className="min-h-screen">
      {/* Navigation */}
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
              <Link href="/models" className="text-gray-700 hover:text-primary-600 transition">模特资料</Link>
              <Link href="/koc" className="text-gray-700 hover:text-primary-600 transition">KOC代发</Link>
              <Link href="/content-commerce" className="text-gray-700 hover:text-primary-600 transition">内容电商</Link>
              <Link href="/about" className="text-gray-700 hover:text-primary-600 transition">关于我们</Link>
              <Link href="/contact" className="text-gray-700 hover:text-primary-600 transition">联系我们</Link>
              <a 
                href="https://e.tb.cn/h.im8TIhAXFV6Aza7?tk=AD6C54GOCEx" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-red-600 to-red-500 text-white px-4 py-2 rounded-lg hover:from-red-700 hover:to-red-600 transition inline-flex items-center gap-1"
              >
                <ShoppingBag className="w-4 h-4" />
                立即下单
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-2 space-y-1">
              <Link href="/" className="block py-2 text-gray-700">首页</Link>
              <Link href="/cases" className="block py-2 text-gray-700">案例展示</Link>
              <Link href="/models" className="block py-2 text-gray-700">模特资料</Link>
              <Link href="/koc" className="block py-2 text-gray-700">KOC代发</Link>
              <Link href="/content-commerce" className="block py-2 text-gray-700">内容电商</Link>
              <Link href="/about" className="block py-2 text-gray-700">关于我们</Link>
              <Link href="/contact" className="block py-2 text-gray-700">联系我们</Link>
              <a 
                href="https://e.tb.cn/h.im8TIhAXFV6Aza7?tk=AD6C54GOCEx" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block py-2 text-red-600 font-medium flex items-center gap-1"
              >
                立即下单 <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Banner轮播 */}
      <section className="relative h-[500px] md:h-[600px] mt-16 overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div 
              className="absolute inset-0 bg-gradient-to-r from-primary-900/80 to-primary-600/60"
              style={{
                backgroundImage: `url(${slide.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="relative h-full flex items-center justify-center text-center text-white px-4">
              <div>
                <h1 className="text-4xl md:text-6xl font-bold mb-4">{slide.title}</h1>
                <p className="text-xl md:text-2xl mb-8">{slide.subtitle}</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link 
                    href="/cases" 
                    className="bg-primary-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-primary-700 transition inline-flex items-center justify-center"
                  >
                    查看案例 <ChevronRight className="w-5 h-5 ml-1" />
                  </Link>
                  <a 
                    href="https://e.tb.cn/h.im8TIhAXFV6Aza7?tk=AD6C54GOCEx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gradient-to-r from-red-600 to-red-500 text-white px-8 py-3 rounded-lg font-medium hover:from-red-700 hover:to-red-600 transition inline-flex items-center justify-center shadow-lg"
                  >
                    <ShoppingBag className="w-5 h-5 mr-2" /> 立即下单
                    <ExternalLink className="w-4 h-4 ml-1" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition ${
                index === currentSlide ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 服务特色 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">我们的服务</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">专业团队，用心服务，为您的电商之路保驾护航</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                image: '/images/service-video.jpg',
                title: '视频拍摄',
                desc: '专业设备，资深摄影师，打造高品质电商视频'
              },
              {
                image: '/images/service-edit.jpg',
                title: '后期制作',
                desc: '精细剪辑，特效包装，让视频更具吸引力'
              },
              {
                image: '/images/service-marketing.jpg',
                title: 'KOC代发',
                desc: '海量达人资源，精准投放，助力品牌种草'
              }
            ].map((service, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden group">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 精选案例 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">精选案例</h2>
              <p className="text-gray-600">查看我们为其他客户打造的优秀作品</p>
            </div>
            <Link href="/cases" className="text-primary-600 hover:text-primary-700 font-medium inline-flex items-center">
              查看全部 <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cases.length > 0 ? cases.map((item: any) => (
              <CaseCard key={item.id} data={item} />
            )) : (
              [1,2,3,4,5,6].map((i) => (
                <div key={i} className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <div className="aspect-video bg-gray-200" />
                  <div className="p-4">
                    <div className="h-6 bg-gray-200 rounded w-3/4 mb-2" />
                    <div className="h-4 bg-gray-200 rounded w-1/2" />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-900 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">准备好开始了吗？</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">联系我们，获取专属视频制作方案和报价</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://e.tb.cn/h.im8TIhAXFV6Aza7?tk=AD6C54GOCEx"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-red-600 to-red-500 text-white px-8 py-3 rounded-lg font-medium hover:from-red-700 hover:to-red-600 transition inline-flex items-center justify-center shadow-lg"
              >
                <ShoppingBag className="w-5 h-5 mr-2" /> 立即下单
                <ExternalLink className="w-4 h-4 ml-1" />
              </a>
              <a 
                href="tel:15624226690" 
                className="bg-white/10 text-white px-8 py-3 rounded-lg font-medium hover:bg-white/20 transition inline-flex items-center justify-center"
              >
                <Phone className="w-5 h-5 mr-2" /> 电话咨询
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <img src="/images/logo.png" alt="文武传媒" className="w-8 h-8 object-contain" />
                <span className="text-xl font-bold text-white">文武传媒</span>
              </div>
              <p className="text-sm">专业电商视频制作服务商，助力您的店铺销量提升</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">快速链接</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/" className="hover:text-white transition">首页</Link></li>
                <li><Link href="/cases" className="hover:text-white transition">案例展示</Link></li>
                <li><Link href="/koc" className="hover:text-white transition">KOC代发</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">服务支持</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about" className="hover:text-white transition">关于我们</Link></li>
                <li><Link href="/contact" className="hover:text-white transition">联系我们</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">联系方式</h4>
              <ul className="space-y-2 text-sm">
                <li>电话：15624226690</li>
                <li>邮箱：2870802709@qq.com</li>
                <li>地址一：山东省德州市家装联盟三楼</li>
                <li>地址二：山东省潍坊市奎文区阳光100</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2024 文武传媒. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}

function CaseCard({ data }: { data: any }) {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden group hover:shadow-md transition">
      <div className="aspect-video relative overflow-hidden">
        {data.coverImage ? (
          <img 
            src={data.coverImage} 
            alt={data.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300" />
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition flex items-center justify-center">
          <Play className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition transform scale-75 group-hover:scale-100" />
        </div>
        {data.category && (
          <span className="absolute top-3 left-3 bg-primary-600 text-white text-xs px-2 py-1 rounded">
            {data.category}
          </span>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1">{data.title}</h3>
        <p className="text-sm text-gray-600 line-clamp-2">{data.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-gray-500">{data.clientName}</span>
          <Link href={`/cases/${data.id}`} className="text-primary-600 text-sm hover:underline">
            查看详情
          </Link>
        </div>
      </div>
    </div>
  )
}
