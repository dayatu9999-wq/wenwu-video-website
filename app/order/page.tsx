'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, ShoppingBag, CreditCard, Check, ExternalLink } from 'lucide-react'

export default function OrderPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [step, setStep] = useState(1)
  const [orderData, setOrderData] = useState({
    serviceType: '',
    packageName: '',
    price: 0,
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    companyName: '',
    requirements: '',
    payMethod: 'alipay'
  })
  const [submitting, setSubmitting] = useState(false)
  const [orderId, setOrderId] = useState('')

  const services = [
    { id: 'basic', name: '基础套餐', price: 999 },
    { id: 'standard', name: '标准套餐', price: 2999 },
    { id: 'premium', name: '旗舰套餐', price: 5999 },
    { id: 'custom', name: '定制服务', price: 0 }
  ]

  const handleServiceSelect = (service: any) => {
    setOrderData({
      ...orderData,
      serviceType: service.id,
      packageName: service.name,
      price: service.price
    })
    setStep(2)
  }

  const handleSubmit = async () => {
    setSubmitting(true)
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      })
      const data = await res.json()
      if (data.success) {
        setOrderId(data.orderId)
        setStep(4)
      }
    } catch (error) {
      console.error('Order error:', error)
    } finally {
      setSubmitting(false)
    }
  }

  const getPayUrl = () => {
    if (orderData.payMethod === 'taobao') {
      return 'https://www.taobao.com'
    }
    return `/api/pay?orderId=${orderId}&method=${orderData.payMethod}`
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
              <Link href="/about" className="block py-2 text-gray-700">关于我们</Link>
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
            <span className="text-gray-900">立即下单</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">立即下单</h1>
          <p className="text-gray-600 mt-2">选择服务套餐，开启您的视频制作之旅</p>
        </div>
      </section>

      <section className="py-6 bg-white border-b">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {['选择套餐', '填写信息', '确认支付', '完成订单'].map((label, index) => (
              <div key={index} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step > index + 1 ? 'bg-green-500 text-white' :
                  step === index + 1 ? 'bg-primary-600 text-white' :
                  'bg-gray-200 text-gray-500'
                }`}>
                  {step > index + 1 ? <Check className="w-5 h-5" /> : index + 1}
                </div>
                <span className={`ml-2 text-sm hidden sm:block ${
                  step >= index + 1 ? 'text-gray-900' : 'text-gray-400'
                }`}>
                  {label}
                </span>
                {index < 3 && (
                  <div className={`w-12 sm:w-24 h-1 mx-2 sm:mx-4 ${
                    step > index + 1 ? 'bg-green-500' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {step === 1 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">选择服务套餐</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {services.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => handleServiceSelect(service)}
                    className="p-6 bg-white rounded-xl border-2 border-gray-200 hover:border-primary-500 transition text-left"
                  >
                    <h3 className="font-semibold text-gray-900">{service.name}</h3>
                    <p className="text-2xl font-bold text-primary-600 mt-2">
                      {service.price === 0 ? '面议' : `¥${service.price}`}
                    </p>
                    <p className="text-gray-500 text-sm mt-1">
                      {service.id === 'custom' ? '根据需求定制报价' : ''}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">填写联系信息</h2>
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="mb-6 p-4 bg-primary-50 rounded-lg">
                  <p className="text-sm text-gray-600">已选套餐</p>
                  <p className="font-semibold text-gray-900">{orderData.packageName}</p>
                  <p className="text-primary-600 font-bold">
                    {orderData.price === 0 ? '面议' : `¥${orderData.price}`}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        您的姓名 <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={orderData.customerName}
                        onChange={(e) => setOrderData({...orderData, customerName: e.target.value})}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="请输入姓名"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        联系电话 <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        value={orderData.customerPhone}
                        onChange={(e) => setOrderData({...orderData, customerPhone: e.target.value})}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="请输入手机号"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        电子邮箱
                      </label>
                      <input
                        type="email"
                        value={orderData.customerEmail}
                        onChange={(e) => setOrderData({...orderData, customerEmail: e.target.value})}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="请输入邮箱"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        公司名称
                      </label>
                      <input
                        type="text"
                        value={orderData.companyName}
                        onChange={(e) => setOrderData({...orderData, companyName: e.target.value})}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="请输入公司名称"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      需求描述
                    </label>
                    <textarea
                      rows={4}
                      value={orderData.requirements}
                      onChange={(e) => setOrderData({...orderData, requirements: e.target.value})}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="请描述您的视频制作需求..."
                    />
                  </div>
                </div>

                <div className="flex gap-4 mt-6">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition"
                  >
                    上一步
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    disabled={!orderData.customerName || !orderData.customerPhone}
                    className="flex-1 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    下一步
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">确认并支付</h2>
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="border-b pb-6 mb-6">
                  <h3 className="font-semibold text-gray-900 mb-4">订单信息</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">服务套餐</span>
                      <span className="font-medium">{orderData.packageName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">联系人</span>
                      <span className="font-medium">{orderData.customerName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">联系电话</span>
                      <span className="font-medium">{orderData.customerPhone}</span>
                    </div>
                    {orderData.companyName && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">公司名称</span>
                        <span className="font-medium">{orderData.companyName}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex justify-between mt-4 pt-4 border-t">
                    <span className="font-semibold text-gray-900">订单金额</span>
                    <span className="text-2xl font-bold text-primary-600">
                      {orderData.price === 0 ? '面议' : `¥${orderData.price}`}
                    </span>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-4">选择支付方式</h3>
                  <div className="space-y-3">
                    <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:border-primary-500 transition">
                      <input
                        type="radio"
                        name="payMethod"
                        value="alipay"
                        checked={orderData.payMethod === 'alipay'}
                        onChange={(e) => setOrderData({...orderData, payMethod: e.target.value})}
                        className="w-4 h-4 text-primary-600"
                      />
                      <CreditCard className="w-6 h-6 ml-3 text-blue-500" />
                      <span className="ml-3 font-medium">支付宝支付</span>
                    </label>
                    <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:border-primary-500 transition">
                      <input
                        type="radio"
                        name="payMethod"
                        value="wechat"
                        checked={orderData.payMethod === 'wechat'}
                        onChange={(e) => setOrderData({...orderData, payMethod: e.target.value})}
                        className="w-4 h-4 text-primary-600"
                      />
                      <CreditCard className="w-6 h-6 ml-3 text-green-500" />
                      <span className="ml-3 font-medium">微信支付</span>
                    </label>
                    <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:border-primary-500 transition">
                      <input
                        type="radio"
                        name="payMethod"
                        value="taobao"
                        checked={orderData.payMethod === 'taobao'}
                        onChange={(e) => setOrderData({...orderData, payMethod: e.target.value})}
                        className="w-4 h-4 text-primary-600"
                      />
                      <ShoppingBag className="w-6 h-6 ml-3 text-orange-500" />
                      <span className="ml-3 font-medium">淘宝店铺下单</span>
                    </label>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setStep(2)}
                    className="flex-1 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition"
                  >
                    上一步
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={submitting}
                    className="flex-1 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition disabled:opacity-50"
                  >
                    {submitting ? '处理中...' : '确认支付'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">订单提交成功！</h2>
              <p className="text-gray-600 mb-6">订单号：{orderId}</p>
              
              {orderData.payMethod === 'taobao' ? (
                <div className="bg-orange-50 rounded-xl p-6 mb-6">
                  <p className="text-gray-700 mb-4">请点击下方按钮前往淘宝店铺完成支付</p>
                  <a
                    href={getPayUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-orange-500 text-white px-8 py-3 rounded-lg font-medium hover:bg-orange-600 transition"
                  >
                    <ShoppingBag className="w-5 h-5 mr-2" /> 前往淘宝支付
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </a>
                </div>
              ) : (
                <div className="bg-white rounded-xl p-6 mb-6 shadow-sm">
                  <p className="text-gray-700 mb-4">请扫描下方二维码完成支付</p>
                  <div className="w-48 h-48 bg-gray-100 rounded-lg mx-auto flex items-center justify-center">
                    <span className="text-gray-400">支付二维码</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-4">
                    {orderData.payMethod === 'alipay' ? '支付宝' : '微信'}支付 ¥{orderData.price}
                  </p>
                </div>
              )}
              
              <div className="flex gap-4 justify-center">
                <Link
                  href="/"
                  className="px-8 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition"
                >
                  返回首页
                </Link>
                <Link
                  href="/cases"
                  className="px-8 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition"
                >
                  查看案例
                </Link>
              </div>
            </div>
          )}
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
