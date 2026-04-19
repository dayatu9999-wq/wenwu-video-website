'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, MapPin, Phone, Mail, Clock, Send } from 'lucide-react'

export default function ContactPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    message: ''
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      
      if (res.ok) {
        setSubmitted(true)
        setFormData({ name: '', phone: '', email: '', company: '', message: '' })
      }
    } catch (error) {
      console.error('Submit error:', error)
    } finally {
      setSubmitting(false)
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
              <Link href="/koc" className="text-gray-700 hover:text-primary-600 transition">KOC代发</Link>
              <Link href="/content-commerce" className="text-gray-700 hover:text-primary-600 transition">内容电商</Link>
              <Link href="/about" className="text-gray-700 hover:text-primary-600 transition">关于我们</Link>
              <Link href="/contact" className="text-primary-600 font-medium">联系我们</Link>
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
              <Link href="/about" className="block py-2 text-gray-700">关于我们</Link>
              <Link href="/contact" className="block py-2 text-primary-600 font-medium">联系我们</Link>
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
            <span className="text-gray-900">联系我们</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">联系我们</h1>
          <p className="text-gray-600 mt-2">有任何问题？我们随时为您服务</p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-8">联系方式</h2>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="font-semibold text-gray-900">电话咨询</h3>
                    <p className="text-gray-600 mt-1">15624226690</p>
                    <p className="text-gray-500 text-sm">工作日 9:00-18:00</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="font-semibold text-gray-900">邮件联系</h3>
                    <p className="text-gray-600 mt-1">2870802709@qq.com</p>
                    <p className="text-gray-500 text-sm">24小时内回复</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="font-semibold text-gray-900">公司地址</h3>
                    <p className="text-gray-600 mt-1">地址一：山东省德州市家装联盟三楼</p>
                    <p className="text-gray-600">地址二：山东省潍坊市奎文区阳光100</p>
                    <p className="text-gray-500 text-sm">欢迎来访洽谈</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary-600" />
                  </div>
                  <div className="ml-4">
                    <h3 className="font-semibold text-gray-900">工作时间</h3>
                    <p className="text-gray-600 mt-1">周一至周五 9:00-18:00</p>
                    <p className="text-gray-500 text-sm">周末及节假日休息</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-gray-100 rounded-xl">
                <h3 className="font-semibold text-gray-900 mb-4">扫码添加微信</h3>
                <div className="w-48 bg-white rounded-lg overflow-hidden">
                  <img src="/images/wechat-qr.jpg" alt="文文微信二维码" className="w-full h-auto" />
                </div>
                <p className="text-sm text-gray-500 mt-2">微信号：文文</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">在线咨询</h2>
              
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">提交成功！</h3>
                  <p className="text-gray-600">我们会尽快与您联系</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-primary-600 hover:underline"
                  >
                    继续咨询
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        您的姓名 <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="请输入姓名"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        联系电话 <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="请输入手机号"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        电子邮箱
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="请输入邮箱"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        公司名称
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({...formData, company: e.target.value})}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="请输入公司名称"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      咨询内容 <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="请描述您的需求..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-primary-600 text-white py-3 rounded-lg font-medium hover:bg-primary-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    {submitting ? (
                      <span>提交中...</span>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" /> 提交咨询
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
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
