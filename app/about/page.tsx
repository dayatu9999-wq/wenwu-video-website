'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Users, Award, Clock, Target, CheckCircle } from 'lucide-react'

export default function AboutPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const stats = [
    { number: '500+', label: '服务客户' },
    { number: '2000+', label: '制作视频' },
    { number: '99%', label: '客户满意度' },
    { number: '7年', label: '行业经验' }
  ]

  const team = [
    { name: '张经理', role: '创始人 / 导演', desc: '10年影视制作经验，曾服务于多家知名品牌' },
    { name: '李摄影', role: '首席摄影师', desc: '擅长产品拍摄，对光影有独特见解' },
    { name: '王剪辑', role: '后期总监', desc: '精通各类剪辑软件，作品风格多样' },
    { name: '陈策划', role: '创意策划', desc: '深谙电商营销，创意无限' }
  ]

  const advantages = [
    {
      icon: <Users className="w-8 h-8" />,
      title: '专业团队',
      desc: '拥有多年电商视频制作经验的专业团队，从策划到交付全程把控'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: '品质保证',
      desc: '严格的质量控制体系，每个作品都经过多轮审核，确保交付精品'
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: '高效交付',
      desc: '标准化制作流程，最快3天交付，满足您的紧急需求'
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: '精准定位',
      desc: '深入了解电商平台规则，制作符合平台调性的优质内容'
    }
  ]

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
              <Link href="/koc" className="text-gray-700 hover:text-primary-600 transition">KOC代发</Link>
              <Link href="/content-commerce" className="text-gray-700 hover:text-primary-600 transition">内容电商</Link>
              <Link href="/about" className="text-primary-600 font-medium">关于我们</Link>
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
              <Link href="/koc" className="block py-2 text-gray-700">KOC代发</Link>
              <Link href="/content-commerce" className="block py-2 text-gray-700">内容电商</Link>
              <Link href="/about" className="block py-2 text-primary-600 font-medium">关于我们</Link>
              <Link href="/contact" className="block py-2 text-gray-700">联系我们</Link>
              <Link href="/order" className="block py-2 text-primary-600 font-medium">立即下单</Link>
            </div>
          </div>
        )}
      </nav>

      <section className="pt-24 pb-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-primary-600">首页</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">关于我们</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">关于我们</h1>
          <p className="text-gray-600 mt-2">专业电商视频制作，助力品牌成长</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">文武传媒 - 专业电商视频制作</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                文武传媒成立于2017年，是一家专注于电商视频制作的综合性传媒公司。多年来，我们深耕电商视觉领域，
                积累了丰富的行业经验和优质资源，成为众多知名品牌的长期合作伙伴。
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                <strong>我们的核心优势：</strong>拥有超过50个专业拍摄场景，涵盖家居、办公、商业、户外等多种风格；
                签约模特资源超过100位，覆盖各类风格和年龄段；专业团队30余人，从策划、拍摄到后期制作全流程把控。
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                累计服务超过500家电商企业，制作视频超过2000条，帮助客户平均提升店铺转化率30%以上。
                我们不仅是视频制作商，更是您的电商视觉营销合作伙伴。
              </p>
              <div className="space-y-3">
                {['专业团队，经验丰富', '品质保证，精益求精', '高效交付，准时守信', '售后无忧，全程跟进'].map((item, index) => (
                  <div key={index} className="flex items-center text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video rounded-2xl overflow-hidden shadow-lg">
                <img 
                  src="/images/about-team.jpg" 
                  alt="文武传媒团队"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-primary-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">核心优势</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">为什么选择我们？因为我们专业、高效、值得信赖</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((item, index) => (
              <div key={index} className="text-center p-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-xl text-primary-600 mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">核心团队</h2>
            <p className="text-gray-600">专业的团队，为您提供专业的服务</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-sm">
                <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                <p className="text-primary-600 text-sm mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">合作伙伴</h2>
            <p className="text-gray-600">感谢以下品牌对我们的信任与支持</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
                <span className="text-gray-400 text-sm">品牌LOGO</span>
              </div>
            ))}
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
