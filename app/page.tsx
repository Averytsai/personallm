'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Plus, 
  Search, 
  BookOpen, 
  Clock, 
  MoreHorizontal,
  FileText,
  Globe,
  Youtube,
  Mic,
  Settings,
  HelpCircle,
  X,
  Upload,
  Sparkles,
  Bot,
  Zap
} from 'lucide-react'
import Link from 'next/link'

// 預設筆記本
const presetNotebooks = [
  {
    id: 'glows-ai',
    title: 'Glows.ai 知識機器人',
    description: '了解 Glows.ai 的產品功能、定價方案和使用教學',
    sources: 8,
    icon: 'bot',
    gradient: 'from-cyan-500 to-blue-600',
  },
]

// 最近的筆記本
const recentNotebooks = [
  {
    id: '1',
    title: '人工智慧研究論文',
    sources: 12,
    lastModified: '2小時前',
  },
  {
    id: '2',
    title: '市場分析報告 2024',
    sources: 8,
    lastModified: '昨天',
  },
  {
    id: '3',
    title: '產品開發文檔',
    sources: 15,
    lastModified: '3天前',
  },
  {
    id: '4',
    title: '學習筆記 - React 進階',
    sources: 6,
    lastModified: '1週前',
  },
]

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [showCreateModal, setShowCreateModal] = useState(false)

  const filteredNotebooks = recentNotebooks.filter(nb => {
    if (searchQuery) {
      return nb.title.toLowerCase().includes(searchQuery.toLowerCase())
    }
    return true
  })

  return (
    <div className="min-h-screen bg-[#121212]">
      {/* 頂部導航欄 */}
      <header className="sticky top-0 z-50 bg-[#1a1a1a] border-b border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 
                            flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-semibold text-xl text-white">PersonalLM</span>
          </div>

          {/* 右側按鈕 */}
          <div className="flex items-center gap-2">
            <button className="p-2.5 rounded-full hover:bg-[#2a2a2a] transition-colors">
              <HelpCircle className="w-5 h-5 text-gray-400" />
            </button>
            <button className="p-2.5 rounded-full hover:bg-[#2a2a2a] transition-colors">
              <Settings className="w-5 h-5 text-gray-400" />
            </button>
            <div className="w-9 h-9 ml-2 rounded-full bg-blue-600 flex items-center justify-center 
                            text-white text-sm font-medium cursor-pointer">
              U
            </div>
          </div>
        </div>
      </header>

      {/* 主內容區 */}
      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* 歡迎區塊 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-medium text-white mb-4">
            歡迎使用 PersonalLM
          </h1>
          <p className="text-lg text-gray-400 mb-8">
            上傳來源，開始與您的資料對話
          </p>
          
          {/* 新建筆記本按鈕 */}
          <button
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white 
                       font-medium rounded-full hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            新建筆記本
          </button>
        </div>

        {/* 搜索框 */}
        <div className="max-w-md mx-auto mb-10">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              placeholder="搜尋筆記本..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-[#252525] rounded-full border border-[#3a3a3a]
                         focus:border-blue-500 focus:outline-none
                         transition-all text-white placeholder-gray-500"
            />
          </div>
        </div>

        {/* 預設區塊 */}
        <div className="mb-10">
          <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-4">
            預設
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {presetNotebooks.map((notebook, index) => (
              <motion.div
                key={notebook.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link href={`/notebook/${notebook.id}`}>
                  <div className="group relative overflow-hidden bg-[#1a1a1a] rounded-2xl border border-[#2a2a2a] p-5
                                  hover:border-cyan-500/50 hover:bg-[#1f1f1f]
                                  transition-all cursor-pointer">
                    {/* 背景漸變 */}
                    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${notebook.gradient} 
                                     opacity-10 blur-2xl rounded-full -translate-y-8 translate-x-8`} />
                    
                    {/* 圖標和標題 */}
                    <div className="relative flex items-start gap-3 mb-3">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${notebook.gradient} 
                                      flex items-center justify-center flex-shrink-0`}>
                        <Bot className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-white group-hover:text-cyan-400 transition-colors">
                          {notebook.title}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                          {notebook.description}
                        </p>
                      </div>
                    </div>

                    {/* 底部信息 */}
                    <div className="relative flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1.5">
                        <FileText className="w-4 h-4" />
                        <span>{notebook.sources} 個來源</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-cyan-400">
                        <Sparkles className="w-4 h-4" />
                        <span>預設</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 最近的筆記本 */}
        {filteredNotebooks.length > 0 && (
          <div>
            <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-4">
              最近的筆記本
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredNotebooks.map((notebook, index) => (
                <motion.div
                  key={notebook.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link href={`/notebook/${notebook.id}`}>
                    <div className="group bg-[#1a1a1a] rounded-2xl border border-[#2a2a2a] p-5
                                    hover:border-[#3a3a3a] hover:bg-[#1f1f1f]
                                    transition-all cursor-pointer">
                      {/* 圖標和標題 */}
                      <div className="flex items-start gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 
                                        flex items-center justify-center flex-shrink-0">
                          <BookOpen className="w-5 h-5 text-blue-400" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-white truncate group-hover:text-blue-400 transition-colors">
                            {notebook.title}
                          </h3>
                        </div>
                        <button 
                          onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                          }}
                          className="p-1 rounded-full hover:bg-[#2a2a2a] opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <MoreHorizontal className="w-5 h-5 text-gray-500" />
                        </button>
                      </div>

                      {/* 底部信息 */}
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1.5">
                          <FileText className="w-4 h-4" />
                          <span>{notebook.sources} 個來源</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4" />
                          <span>{notebook.lastModified}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}

              {/* 新建卡片 */}
              <button
                onClick={() => setShowCreateModal(true)}
                className="group bg-[#1a1a1a] rounded-2xl border-2 border-dashed border-[#2a2a2a] p-5
                           hover:border-blue-500/50 hover:bg-[#1f1f1f]
                           flex flex-col items-center justify-center gap-3 min-h-[140px]
                           transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-[#252525] group-hover:bg-blue-500/20 
                                flex items-center justify-center transition-colors">
                  <Plus className="w-6 h-6 text-gray-500 group-hover:text-blue-400" />
                </div>
                <span className="text-sm font-medium text-gray-500 group-hover:text-blue-400">
                  新建筆記本
                </span>
              </button>
            </div>
          </div>
        )}

        {/* 空狀態 */}
        {filteredNotebooks.length === 0 && searchQuery && (
          <div className="text-center py-16">
            <Search className="w-12 h-12 mx-auto mb-4 text-gray-600" />
            <h3 className="text-lg font-medium text-white mb-1">找不到筆記本</h3>
            <p className="text-gray-500">嘗試不同的搜索關鍵詞</p>
          </div>
        )}
      </main>

      {/* 新建筆記本彈窗 */}
      <AnimatePresence>
        {showCreateModal && (
          <CreateNotebookModal onClose={() => setShowCreateModal(false)} />
        )}
      </AnimatePresence>
    </div>
  )
}

// 新建筆記本彈窗組件
function CreateNotebookModal({ onClose }: { onClose: () => void }) {
  const [activeType, setActiveType] = useState<string>('file')

  const sourceTypes = [
    { id: 'file', label: '文件上傳', icon: Upload, desc: 'PDF、TXT、Markdown' },
    { id: 'url', label: '網站連結', icon: Globe, desc: '貼上網址' },
    { id: 'youtube', label: 'YouTube', icon: Youtube, desc: '影片字幕' },
    { id: 'audio', label: '音頻檔案', icon: Mic, desc: 'MP3、WAV' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* 背景遮罩 */}
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />

      {/* 彈窗內容 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-2xl bg-[#1a1a1a] rounded-3xl border border-[#2a2a2a] shadow-2xl overflow-hidden"
      >
        {/* 頭部 */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-[#2a2a2a]">
          <div>
            <h2 className="text-2xl font-medium text-white">建立新筆記本</h2>
            <p className="text-gray-500 mt-1">上傳來源開始與您的資料對話</p>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 rounded-full hover:bg-[#2a2a2a] transition-colors"
          >
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        {/* 內容 */}
        <div className="p-8">
          {/* 來源類型選擇 */}
          <div className="grid grid-cols-4 gap-3 mb-6">
            {sourceTypes.map(({ id, label, icon: Icon, desc }) => (
              <button
                key={id}
                onClick={() => setActiveType(id)}
                className={`p-4 rounded-2xl border-2 transition-all text-center
                  ${activeType === id
                    ? 'border-blue-500 bg-blue-500/10'
                    : 'border-[#2a2a2a] hover:border-[#3a3a3a]'
                  }`}
              >
                <Icon className={`w-6 h-6 mx-auto mb-2 
                  ${activeType === id ? 'text-blue-400' : 'text-gray-500'}`} 
                />
                <p className={`text-sm font-medium 
                  ${activeType === id ? 'text-blue-400' : 'text-gray-300'}`}>
                  {label}
                </p>
              </button>
            ))}
          </div>

          {/* 拖放上傳區 */}
          <div className="border-2 border-dashed border-[#2a2a2a] rounded-2xl p-12 
                          hover:border-blue-500/50 hover:bg-blue-500/5
                          transition-colors cursor-pointer text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#252525] 
                            flex items-center justify-center">
              <Upload className="w-8 h-8 text-gray-500" />
            </div>
            <p className="text-lg font-medium text-gray-300 mb-2">
              拖放文件到這裡
            </p>
            <p className="text-gray-500 mb-4">
              或點擊選擇文件
            </p>
            <p className="text-sm text-gray-600">
              支援 PDF、TXT、Markdown、音頻檔案（最大 50MB）
            </p>
          </div>

          {/* 或者輸入網址 */}
          {(activeType === 'url' || activeType === 'youtube') && (
            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                {activeType === 'youtube' ? 'YouTube 網址' : '網站網址'}
              </label>
              <input
                type="url"
                placeholder={activeType === 'youtube' 
                  ? 'https://www.youtube.com/watch?v=...'
                  : 'https://example.com/article'
                }
                className="w-full px-4 py-3 rounded-xl bg-[#252525] border border-[#3a3a3a]
                           focus:border-blue-500 focus:outline-none
                           transition-all text-white placeholder-gray-500"
              />
            </div>
          )}
        </div>

        {/* 底部按鈕 */}
        <div className="px-8 py-6 border-t border-[#2a2a2a] flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-full text-gray-400 hover:bg-[#252525] 
                       font-medium transition-colors"
          >
            取消
          </button>
          <button className="px-6 py-2.5 rounded-full bg-blue-600 text-white 
                             font-medium hover:bg-blue-700 transition-colors
                             flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            建立筆記本
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}
