'use client';

import { useState, useEffect } from 'react';
import { ShoppingCart, X, ExternalLink } from 'lucide-react';

const TMALL_URL = 'https://e.tb.cn/h.im8TIhAXFV6Aza7?tk=AD6C54GOCEx';

export default function FloatingOrderButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // 滚动超过 300px 显示按钮
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOrder = () => {
    window.open(TMALL_URL, '_blank', 'noopener,noreferrer');
  };

  if (!isVisible) return null;

  return (
    <>
      {/* 浮动按钮 */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-3">
        {/* 展开的菜单 */}
        {isOpen && (
          <div className="bg-white rounded-2xl shadow-2xl p-6 mb-2 w-80 animate-in slide-in-from-bottom-2">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-lg text-gray-900">立即下单</h3>
                <p className="text-sm text-gray-500">跳转至天猫官方旗舰店</p>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-3">
              <div className="bg-gradient-to-r from-red-50 to-orange-50 p-4 rounded-xl border border-red-100">
                <p className="text-sm text-gray-700 mb-2">正品保障 · 官方直营 · 售后无忧</p>
                <div className="flex items-center gap-2 text-red-600 text-sm font-medium">
                  <span>天猫旗舰店</span>
                  <ExternalLink className="w-4 h-4" />
                </div>
              </div>
              
              <button
                onClick={handleOrder}
                className="w-full bg-gradient-to-r from-red-600 to-red-500 text-white py-3 rounded-xl font-semibold hover:from-red-700 hover:to-red-600 transition shadow-lg flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                去天猫下单
                <ExternalLink className="w-4 h-4" />
              </button>
              
              <p className="text-xs text-gray-400 text-center">
                点击后将跳转到天猫店铺页面
              </p>
            </div>
          </div>
        )}
        
        {/* 主按钮 */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-gradient-to-r from-red-600 to-red-500 text-white p-4 rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-110 flex items-center gap-2 group"
        >
          <ShoppingCart className="w-6 h-6 group-hover:animate-bounce" />
          <span className="font-semibold pr-1">立即下单</span>
        </button>
      </div>
    </>
  );
}
