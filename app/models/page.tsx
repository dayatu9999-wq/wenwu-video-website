'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, User, Ruler, Weight, ArrowLeft, Lock } from 'lucide-react'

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
}

export default function ModelsPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [models, setModels] = useState<ModelCard[]>([])
  const [selectedModel, setSelectedModel] = useState<ModelCard | null>(null)
  const [isVerified, setIsVerified] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // 检查是否已经验证过
    const verified = sessionStorage.getItem('modelCardsVerified')
    if (verified === 'true') {
      setIsVerified(true)
    }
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
    } finally {
      setLoading(false)
    }
  }

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    try {
      const res = await fetch('/api/model-cards/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      })
      const data = await res.json()
      
      if (data.success) {
        setIsVerified(true)
        sessionStorage.setItem('modelCardsVerified', 'true')
      } else {
        setError(data.message || '密码错误')
      }
    } catch (error) {
      setError('验证失败，请重试')
    }
  }

  // 密码验证页面
  if (!isVerified) {
    return (
      <main className="min-h-screen bg-gray-50">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link href="/" className="flex items-center space-x-2">
                <span className="text-xl font-bold text-gray-900">文武传媒</span>
              </Link>
              <Link href="/" className="text-gray-600 hover:text-gray-900">
                返回首页
              </Link>
            </div>
          </div>
        </nav>

        <div className="pt-32 pb-16 px-4">
          <div className="max-w-md mx-auto">
            <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Lock className="w-8 h-8 text-primary-600" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">模特资料库</h1>
              <p className="text-gray-600 mb-8">请输入访问密码查看模特资料</p>
              
              <form onSubmit={handleVerify} className="space-y-4">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="请输入密码"
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  required
                />
                {error && (
                  <p className="text-red-600 text-sm">{error}</p>
                )}
                <button
                  type="submit"
                  className="w-full py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
                >
                  进入查看
                </button>
              </form>
              
              <p className="mt-6 text-sm text-gray-500">
                需要访问权限？请联系客服获取密码
              </p>
            </div>
          </div>
        </div>
      </main>
    )
  }

  // 模特详情页
  if (selectedModel) {
    return (
      <main className="min-h-screen bg-gray-50">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link href="/" className="flex items-center space-x-2">
                <span className="text-xl font-bold text-gray-900">文武传媒</span>
              </Link>
              <button 
                onClick={() => setSelectedModel(null)}
                className="flex items-center text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="w-5 h-5 mr-1" /> 返回列表
              </button>
            </div>
          </div>
        </nav>

        <div className="pt-24 pb-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* 照片区域 */}
              <div className="space-y-4">
                {selectedModel.photos && selectedModel.photos.length > 0 ? (
                  <>
                    <div className="aspect-[3/4] rounded-xl overflow-hidden bg-gray-100">
                      <img 
                        src={selectedModel.photos[0]} 
                        alt={selectedModel.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {selectedModel.photos.length > 1 && (
                      <div className="grid grid-cols-4 gap-2">
                        {selectedModel.photos.slice(1).map((photo, index) => (
                          <div key={index} className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                            <img 
                              src={photo} 
                              alt={`${selectedModel.name} ${index + 2}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <div className="aspect-[3/4] rounded-xl bg-gray-100 flex items-center justify-center">
                    <User className="w-24 h-24 text-gray-300" />
                  </div>
                )}
              </div>

              {/* 信息区域 */}
              <div className="bg-white rounded-xl p-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">{selectedModel.name}</h1>
                
                {/* 三围数据 */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {selectedModel.height && (
                    <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                      <Ruler className="w-5 h-5 text-primary-600" />
                      <div>
                        <p className="text-sm text-gray-500">身高</p>
                        <p className="font-semibold">{selectedModel.height} cm</p>
                      </div>
                    </div>
                  )}
                  {selectedModel.weight && (
                    <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                      <Weight className="w-5 h-5 text-primary-600" />
                      <div>
                        <p className="text-sm text-gray-500">体重</p>
                        <p className="font-semibold">{selectedModel.weight} kg</p>
                      </div>
                    </div>
                  )}
                  {selectedModel.bust && (
                    <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                      <div className="w-5 h-5 rounded-full bg-primary-600 text-white text-xs flex items-center justify-center">胸</div>
                      <div>
                        <p className="text-sm text-gray-500">胸围</p>
                        <p className="font-semibold">{selectedModel.bust} cm</p>
                      </div>
                    </div>
                  )}
                  {selectedModel.waist && (
                    <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                      <div className="w-5 h-5 rounded-full bg-primary-600 text-white text-xs flex items-center justify-center">腰</div>
                      <div>
                        <p className="text-sm text-gray-500">腰围</p>
                        <p className="font-semibold">{selectedModel.waist} cm</p>
                      </div>
                    </div>
                  )}
                  {selectedModel.hips && (
                    <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                      <div className="w-5 h-5 rounded-full bg-primary-600 text-white text-xs flex items-center justify-center">臀</div>
                      <div>
                        <p className="text-sm text-gray-500">臀围</p>
                        <p className="font-semibold">{selectedModel.hips} cm</p>
                      </div>
                    </div>
                  )}
                  {selectedModel.shoeSize && (
                    <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                      <div className="w-5 h-5 rounded-full bg-primary-600 text-white text-xs flex items-center justify-center">鞋</div>
                      <div>
                        <p className="text-sm text-gray-500">鞋码</p>
                        <p className="font-semibold">{selectedModel.shoeSize}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* 标签 */}
                {selectedModel.tags && (
                  <div className="mb-6">
                    <h3 className="text-sm font-medium text-gray-700 mb-2">风格标签</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedModel.tags.split(',').map((tag, i) => (
                        <span key={i} className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                          {tag.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* 简介 */}
                {selectedModel.description && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">个人简介</h3>
                    <p className="text-gray-600 leading-relaxed">{selectedModel.description}</p>
                  </div>
                )}

                {/* 联系按钮 */}
                <div className="mt-8 pt-6 border-t">
                  <Link 
                    href="/order"
                    className="w-full py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition text-center block"
                  >
                    预约拍摄
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    )
  }

  // 模特列表页
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-xl font-bold text-gray-900">文武传媒</span>
            </Link>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-primary-600 transition">首页</Link>
              <Link href="/cases" className="text-gray-700 hover:text-primary-600 transition">案例展示</Link>
              <Link href="/models" className="text-primary-600 font-medium">模特资料</Link>
              <Link href="/koc" className="text-gray-700 hover:text-primary-600 transition">KOC代发</Link>
              <Link href="/content-commerce" className="text-gray-700 hover:text-primary-600 transition">内容电商</Link>
              <Link href="/order" className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition">
                立即下单
              </Link>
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
              <Link href="/models" className="block py-2 text-primary-600 font-medium">模特资料</Link>
              <Link href="/koc" className="block py-2 text-gray-700">KOC代发</Link>
              <Link href="/content-commerce" className="block py-2 text-gray-700">内容电商</Link>
              <Link href="/order" className="block py-2 text-primary-600 font-medium">立即下单</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">模特资料库</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            专业模特资源，为您的电商拍摄提供最佳选择
          </p>
        </div>
      </section>

      {/* Models Grid */}
      <section className="pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
              <p className="mt-2 text-gray-600">加载中...</p>
            </div>
          ) : models.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {models.map((model) => (
                <div 
                  key={model.id} 
                  onClick={() => setSelectedModel(model)}
                  className="bg-white rounded-xl shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition group"
                >
                  <div className="aspect-[3/4] bg-gray-100 relative overflow-hidden">
                    {model.photos && model.photos.length > 0 ? (
                      <img 
                        src={model.photos[0]} 
                        alt={model.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-300">
                        <User className="w-16 h-16" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-lg mb-1">{model.name}</h3>
                    <div className="flex items-center gap-3 text-sm text-gray-500">
                      {model.height && <span>{model.height}cm</span>}
                      {model.weight && <span>{model.weight}kg</span>}
                    </div>
                    {model.tags && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {model.tags.split(',').slice(0, 2).map((tag, i) => (
                          <span key={i} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">
                            {tag.trim()}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">暂无模特资料</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">需要预约模特拍摄？</h2>
          <p className="text-gray-300 mb-8">联系我们，获取专属拍摄方案和报价</p>
          <Link 
            href="/order" 
            className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-primary-700 transition"
          >
            立即咨询
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-400 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>© 2024 文武传媒. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
