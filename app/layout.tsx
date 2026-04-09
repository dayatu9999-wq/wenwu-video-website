import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import FloatingOrderButton from './components/FloatingOrderButton'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '文武传媒 - 专业电商视频拍摄制作',
  description: '文武传媒7年专注电商视频制作，提供主图视频、详情页视频等一站式视觉营销服务',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className={inter.className}>
        {children}
        <FloatingOrderButton />
      </body>
    </html>
  )
}
