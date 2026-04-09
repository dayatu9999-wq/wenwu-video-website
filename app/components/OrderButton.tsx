'use client';

import { useState } from 'react';
import { ShoppingCart, ExternalLink } from 'lucide-react';

interface OrderButtonProps {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  children?: React.ReactNode;
}

const TMALL_URL = 'https://e.tb.cn/h.im8TIhAXFV6Aza7?tk=AD6C54GOCEx MF287';

export default function OrderButton({ 
  variant = 'primary', 
  size = 'md',
  className = '',
  children 
}: OrderButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  const baseStyles = 'inline-flex items-center gap-2 font-semibold rounded-lg transition-all duration-200';
  
  const variantStyles = {
    primary: 'bg-gradient-to-r from-red-600 to-red-500 text-white hover:from-red-700 hover:to-red-600 shadow-lg hover:shadow-xl',
    secondary: 'bg-gradient-to-r from-orange-500 to-orange-400 text-white hover:from-orange-600 hover:to-orange-500',
    outline: 'border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white'
  };

  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  const handleClick = () => {
    // 打开天猫店铺
    window.open(TMALL_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <button
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      <ShoppingCart className={`w-5 h-5 transition-transform ${isHovered ? 'scale-110' : ''}`} />
      {children || '立即下单'}
      <ExternalLink className="w-4 h-4 opacity-70" />
    </button>
  );
}

// 固定在右下角的下单按钮
export function FloatingOrderButton() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <div className={`flex flex-col items-end gap-3 transition-all duration-300 ${isExpanded ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="bg-white rounded-lg shadow-xl p-4 mb-2 max-w-xs">
          <p className="text-sm text-gray-600 mb-3">点击跳转至天猫官方旗舰店下单</p>
          <OrderButton size="sm" className="w-full justify-center">
            去天猫购买
          </OrderButton>
        </div>
      </div>
      
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="bg-gradient-to-r from-red-600 to-red-500 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110"
      >
        <ShoppingCart className="w-6 h-6" />
      </button>
    </div>
  );
}
