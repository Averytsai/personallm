import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PersonalLM - 智能知識助手',
  description: '本地運行的 AI 筆記本助手，上傳文件、分析內容、智能問答',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-TW">
      <body className="bg-nb-bg min-h-screen antialiased">
        {children}
      </body>
    </html>
  )
}

