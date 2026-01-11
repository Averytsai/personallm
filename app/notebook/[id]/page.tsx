'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import {
  ArrowLeft,
  Plus,
  Send,
  FileText,
  Globe,
  Youtube,
  Mic,
  MoreHorizontal,
  MoreVertical,
  MessageSquare,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Edit3,
  Copy,
  Check,
  Loader2,
  X,
  Lightbulb,
  Upload,
  Sparkles,
  Play,
  Pause,
  Settings,
  Share2,
  CheckCircle2,
  Circle,
  Music,
  Video,
  GitBranch,
  FileOutput,
  GraduationCap,
  HelpCircle,
  BarChart3,
  Presentation,
  Pencil,
  Lock,
  MessageCircle,
  Bot,
  Zap,
  Eye
} from 'lucide-react'

// 判斷是否為預設筆記本
const isPresetNotebook = (id: string) => id === 'glows-ai'

// 預設筆記本的 QA 知識集（不可刪除修改）
const presetQASources = [
  { 
    id: 'qa-1', 
    type: 'qa', 
    title: '產品功能介紹', 
    qaCount: 25, 
    questions: [
      { q: 'Glows.ai 是什麼？', a: 'Glows.ai 是一個 AI 驅動的雲端運算平台，提供高效能 GPU 資源，讓開發者可以輕鬆訓練和部署 AI 模型。' },
      { q: '支援哪些 GPU？', a: '我們支援 NVIDIA A100、H100、RTX 4090 等多種高效能 GPU，滿足不同規模的運算需求。' },
      { q: '有哪些主要功能？', a: '主要功能包括：一鍵啟動 GPU 實例、預裝深度學習環境、彈性計費、資料安全加密等。' },
    ]
  },
  { 
    id: 'qa-2', 
    type: 'qa', 
    title: '定價方案', 
    qaCount: 18, 
    questions: [
      { q: '如何計費？', a: '按使用時間計費，最小單位為秒。只需為實際使用的時間付費，沒有最低消費。' },
      { q: '有免費方案嗎？', a: '新用戶註冊即可獲得 $10 美元免費額度，可以免費體驗我們的服務。' },
      { q: '支援哪些付款方式？', a: '支援信用卡、PayPal、加密貨幣等多種付款方式。' },
    ]
  },
  { 
    id: 'qa-3', 
    type: 'qa', 
    title: '使用教學', 
    qaCount: 32, 
    questions: [
      { q: '如何開始使用？', a: '1. 註冊帳號 2. 選擇機器規格 3. 啟動實例 4. 透過 SSH 連接並開始工作' },
      { q: '如何上傳資料？', a: '可以使用 SSH、SFTP 或我們的網頁介面上傳資料，也支援從雲端儲存直接掛載。' },
    ]
  },
  { 
    id: 'qa-4', 
    type: 'qa', 
    title: '常見問題', 
    qaCount: 45, 
    questions: [
      { q: '資料安全嗎？', a: '所有資料都經過加密存儲，我們不會存取您的資料。實例刪除後資料會立即被清除。' },
      { q: '可以隨時停止嗎？', a: '是的，您可以隨時停止或刪除實例，停止後不會產生費用。' },
      { q: '有技術支援嗎？', a: '提供 24/7 線上客服支援，也有詳細的文檔和教學影片。' },
    ]
  },
]

// 預設筆記本的用戶來源（可添加刪除）
const presetUserSources: any[] = []

// 一般筆記本的來源
const regularSources = [
  { id: '1', type: 'pdf', title: 'GPT-4 技術報告.pdf', pages: 98, status: 'ready', selected: true, locked: false },
  { id: '2', type: 'pdf', title: '深度學習基礎教程.pdf', pages: 245, status: 'ready', selected: true, locked: false },
  { id: '3', type: 'url', title: 'OpenAI 官方文檔', status: 'ready', selected: false, locked: false },
  { id: '4', type: 'youtube', title: 'Transformer 架構詳解', duration: '45:32', status: 'ready', selected: true, locked: false },
]

const mockNotes = [
  { id: '1', title: '關鍵要點', content: 'GPT-4 展示了大型語言模型的巨大潛力...', saved: true },
  { id: '2', title: '學習指南', content: '自注意力機制是 Transformer 的核心...', saved: true },
]

const mockChatHistory: any[] = []

const suggestedQuestions = [
  '總結這些文件的主要內容',
  '解釋核心概念和術語',
  '列出關鍵發現和結論',
  '比較不同來源的觀點',
]

const presetSuggestedQuestions = [
  'Glows.ai 是什麼？',
  '如何計費？有什麼優惠？',
  '支援哪些 GPU 型號？',
  '如何開始使用？',
]

// 工作室工具定義
const studioTools = [
  { id: 'audio', label: '語音摘要', icon: Music, color: 'from-purple-500/20 to-purple-600/20', textColor: 'text-purple-300', beta: false },
  { id: 'video', label: '影片摘要', icon: Video, color: 'from-emerald-500/20 to-emerald-600/20', textColor: 'text-emerald-300', beta: false },
  { id: 'mindmap', label: '心智圖', icon: GitBranch, color: 'from-emerald-500/20 to-emerald-600/20', textColor: 'text-emerald-300', beta: false },
  { id: 'report', label: '報告', icon: FileOutput, color: 'from-emerald-500/20 to-emerald-600/20', textColor: 'text-emerald-300', beta: false },
  { id: 'flashcard', label: '學習卡', icon: GraduationCap, color: 'from-emerald-500/20 to-emerald-600/20', textColor: 'text-emerald-300', beta: false },
  { id: 'quiz', label: '測驗', icon: HelpCircle, color: 'from-emerald-500/20 to-emerald-600/20', textColor: 'text-emerald-300', beta: false },
  { id: 'chart', label: '資訊圖表', icon: BarChart3, color: 'from-purple-500/20 to-purple-600/20', textColor: 'text-purple-300', beta: true },
  { id: 'slides', label: '簡報', icon: Presentation, color: 'from-emerald-500/20 to-emerald-600/20', textColor: 'text-emerald-300', beta: true },
]

// 已生成的內容
const generatedContents = [
  { id: '1', type: 'audio', title: 'Glows.ai 揭秘八成費用怎麼省', sources: 1, time: '12 分鐘前', hasAudio: true },
  { id: '2', type: 'note', title: 'Glows.ai 雲端運算資源與硬體規格...', sources: 0, time: '21 分鐘前', hasAudio: false },
]

export default function NotebookPage({ params }: { params: { id: string } }) {
  const isPreset = isPresetNotebook(params.id)
  const [chatInput, setChatInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [chatMessages, setChatMessages] = useState(mockChatHistory)
  const [showSourceModal, setShowSourceModal] = useState(false)
  const [sources, setSources] = useState(isPreset ? presetUserSources : regularSources)
  const [notes, setNotes] = useState(mockNotes)
  const [sourcesExpanded, setSourcesExpanded] = useState(true)
  const [notesExpanded, setNotesExpanded] = useState(true)
  const [activeToolSettings, setActiveToolSettings] = useState<string | null>(null)
  const [generatingTool, setGeneratingTool] = useState<string | null>(null)
  const [viewingQA, setViewingQA] = useState<any | null>(null)
  
  const chatContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight
    }
  }, [chatMessages])

  const handleSendMessage = () => {
    if (!chatInput.trim()) return
    
    const newUserMessage = {
      id: Date.now().toString(),
      role: 'user' as const,
      content: chatInput,
    }
    
    setChatMessages([...chatMessages, newUserMessage])
    setChatInput('')
    setIsTyping(true)
    
    setTimeout(() => {
      const aiResponse = {
        id: (Date.now() + 1).toString(),
        role: 'assistant' as const,
        content: isPreset 
          ? '根據 Glows.ai 的知識庫：\n\n**Glows.ai** 是一個專業的 GPU 雲端運算平台，提供：\n\n• **高效能 GPU** - 支援 NVIDIA A100、H100、RTX 4090\n• **彈性計費** - 按秒計費，用多少付多少\n• **新手優惠** - 註冊即送 $10 美元額度\n\n如需了解更多，可以詢問具體問題！'
          : '根據您選擇的來源文件分析：\n\n**主要發現：**\n• GPT-4 採用了更大規模的模型架構\n• Transformer 的自注意力機制是核心技術\n\n**建議深入閱讀：**\n第一份文件的第 3 章詳細介紹了相關技術。',
      }
      setChatMessages(prev => [...prev, aiResponse])
      setIsTyping(false)
    }, 1500)
  }

  const toggleSourceSelection = (id: string) => {
    setSources(sources.map(s => 
      s.id === id ? { ...s, selected: !s.selected } : s
    ))
  }

  const handleGenerateTool = (toolId: string) => {
    setGeneratingTool(toolId)
    setTimeout(() => {
      setGeneratingTool(null)
    }, 2000)
  }

  const selectedCount = sources.filter(s => s.selected).length
  const currentSuggestions = isPreset ? presetSuggestedQuestions : suggestedQuestions

  return (
    <div className="h-screen flex flex-col bg-[#1a1a1a] overflow-hidden">
      {/* 頂部導航 */}
      <header className="h-14 flex-shrink-0 border-b border-[#2a2a2a] flex items-center px-4 gap-3 bg-[#1a1a1a]">
        <Link href="/" className="p-2 rounded-full hover:bg-[#2a2a2a] transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-400" />
        </Link>
        
        <div className="flex items-center gap-2">
          {isPreset ? (
            <>
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 
                              flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <h1 className="font-medium text-white">Glows.ai 知識機器人</h1>
              <span className="px-2 py-0.5 text-xs font-medium bg-cyan-500/20 text-cyan-400 rounded-full">
                預設
              </span>
            </>
          ) : (
            <>
              <BookOpen className="w-5 h-5 text-blue-400" />
              <h1 className="font-medium text-white">人工智慧研究論文</h1>
            </>
          )}
        </div>

        <div className="flex-1" />

        <button className="p-2 rounded-full hover:bg-[#2a2a2a] transition-colors">
          <Share2 className="w-5 h-5 text-gray-400" />
        </button>
        <button className="p-2 rounded-full hover:bg-[#2a2a2a] transition-colors">
          <MoreHorizontal className="w-5 h-5 text-gray-400" />
        </button>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* 左側邊欄 - 來源 */}
        <aside className="w-72 flex-shrink-0 border-r border-[#2a2a2a] bg-[#1a1a1a] flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto">
            <div className="p-4">
              {/* 來源標題 */}
              <button 
                onClick={() => setSourcesExpanded(!sourcesExpanded)}
                className="w-full flex items-center justify-between mb-3"
              >
                <div className="flex items-center gap-2">
                  {sourcesExpanded ? (
                    <ChevronDown className="w-4 h-4 text-gray-500" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-gray-500" />
                  )}
                  <span className="font-medium text-white">資料來源</span>
                </div>
                <span className="text-sm text-gray-500">{sources.length}</span>
              </button>

              {sourcesExpanded && (
                <>
                  {/* 添加來源按鈕 */}
                  <button
                    onClick={() => setShowSourceModal(true)}
                    className="w-full mb-3 p-3 rounded-xl border border-dashed border-[#3a3a3a]
                               hover:border-blue-500/50 hover:bg-blue-500/5
                               flex items-center justify-center gap-2 transition-colors"
                  >
                    <Plus className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-400">添加來源</span>
                  </button>

                  {/* 預設 QA 知識集（不可刪除修改） */}
                  {isPreset && (
                    <div className="mb-3 p-3 rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 
                                    border border-cyan-500/30">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 
                                        flex items-center justify-center">
                          <MessageCircle className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-white">QA 知識集</span>
                            <Lock className="w-3.5 h-3.5 text-cyan-400" />
                          </div>
                          <p className="text-xs text-gray-400">預設・無法刪除或修改</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500">
                          {presetQASources.reduce((acc, s) => acc + s.qaCount, 0)} 個問答
                        </span>
                        <button 
                          onClick={() => setViewingQA({ 
                            title: 'QA 知識集', 
                            qaCount: presetQASources.reduce((acc, s) => acc + s.qaCount, 0),
                            questions: presetQASources.flatMap(s => s.questions)
                          })}
                          className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          查看內容
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between mb-2 px-1">
                    <button className="text-xs text-blue-400 hover:underline">全選</button>
                    <span className="text-xs text-gray-500">已選 {selectedCount}/{sources.length}</span>
                  </div>

                  {/* 來源列表（用戶添加的來源） */}
                  <div className="space-y-1">
                    {sources.filter((s: any) => !s.locked).length === 0 ? (
                      <p className="text-xs text-gray-500 text-center py-2">
                        尚未添加其他來源
                      </p>
                    ) : (
                      sources.filter((s: any) => !s.locked).map((source: any) => (
                        <div
                          key={source.id}
                          className={`group flex items-start gap-2.5 p-2.5 rounded-lg cursor-pointer transition-colors
                            ${source.selected ? 'bg-blue-500/10' : 'hover:bg-[#252525]'}`}
                          onClick={() => toggleSourceSelection(source.id)}
                        >
                          {/* 選中狀態 */}
                          <div className="mt-0.5">
                            {source.selected ? (
                              <CheckCircle2 className="w-4 h-4 text-blue-400" />
                            ) : (
                              <Circle className="w-4 h-4 text-gray-600" />
                            )}
                          </div>
                          
                          {/* 圖標 */}
                          <SourceIcon type={source.type as any} />
                          
                          {/* 內容 */}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-200 truncate">{source.title}</p>
                            <p className="text-xs text-gray-500">
                              {source.type === 'pdf' && `PDF · ${source.pages} 頁`}
                              {source.type === 'youtube' && `YouTube · ${source.duration}`}
                              {source.type === 'url' && '網頁'}
                            </p>
                          </div>

                          {/* 狀態 */}
                          {source.status === 'processing' && (
                            <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </>
              )}
            </div>

            {/* 筆記區塊 */}
            <div className="p-4 border-t border-[#2a2a2a]">
              <button 
                onClick={() => setNotesExpanded(!notesExpanded)}
                className="w-full flex items-center justify-between mb-3"
              >
                <div className="flex items-center gap-2">
                  {notesExpanded ? (
                    <ChevronDown className="w-4 h-4 text-gray-500" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-gray-500" />
                  )}
                  <span className="font-medium text-white">筆記</span>
                </div>
                <span className="text-sm text-gray-500">{notes.length}</span>
              </button>

              {notesExpanded && (
                <>
                  <button className="w-full mb-3 p-3 rounded-xl border border-dashed border-[#3a3a3a]
                                     hover:border-blue-500/50 hover:bg-blue-500/5
                                     flex items-center justify-center gap-2 transition-colors">
                    <Plus className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-400">新增筆記</span>
                  </button>

                  <div className="space-y-2">
                    {notes.map((note) => (
                      <div key={note.id} className="p-3 rounded-lg bg-[#252525] hover:bg-[#2a2a2a] cursor-pointer transition-colors">
                        <p className="text-sm font-medium text-gray-200 mb-1">{note.title}</p>
                        <p className="text-xs text-gray-500 line-clamp-2">{note.content}</p>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </aside>

        {/* 中間 - 聊天區域 */}
        <main className="flex-1 flex flex-col min-w-0 bg-[#121212]">
          <div ref={chatContainerRef} className="flex-1 overflow-y-auto">
            {chatMessages.length === 0 ? (
              <EmptyChatState 
                onSuggestionClick={(q) => setChatInput(q)} 
                suggestions={currentSuggestions}
                isPreset={isPreset}
              />
            ) : (
              <div className="max-w-3xl mx-auto p-6 space-y-4">
                {chatMessages.map((msg, index) => (
                  <ChatMessage key={msg.id} message={msg} index={index} />
                ))}
                
                {isTyping && (
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 
                                    flex items-center justify-center flex-shrink-0">
                      {isPreset ? <Bot className="w-4 h-4 text-white" /> : <Sparkles className="w-4 h-4 text-white" />}
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2.5 bg-[#252525] rounded-2xl">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 輸入框 */}
          <div className="p-4">
            <div className="max-w-3xl mx-auto">
              <div className="relative bg-[#252525] rounded-full border border-[#3a3a3a]">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      handleSendMessage()
                    }
                  }}
                  placeholder={isPreset ? "詢問關於 Glows.ai 的問題..." : "詢問關於您來源的問題..."}
                  className="w-full px-5 py-3.5 pr-14 bg-transparent rounded-full
                             text-white placeholder-gray-500
                             focus:outline-none"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!chatInput.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 rounded-full 
                             bg-blue-600 text-white disabled:opacity-40 
                             hover:bg-blue-700 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </main>

        {/* 右側 - 工作室 */}
        <aside className="w-80 flex-shrink-0 border-l border-[#2a2a2a] bg-[#1a1a1a] flex flex-col overflow-hidden">
          <div className="p-4 border-b border-[#2a2a2a] flex items-center justify-between">
            <h2 className="font-medium text-white">工作室</h2>
            <button className="p-1.5 rounded hover:bg-[#2a2a2a] transition-colors">
              <Presentation className="w-4 h-4 text-gray-400" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-3">
            {/* 工具卡片網格 */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              {studioTools.map((tool) => (
                <div
                  key={tool.id}
                  className={`relative group rounded-xl p-3 bg-gradient-to-br ${tool.color} 
                              border border-[#3a3a3a] cursor-pointer
                              hover:border-[#4a4a4a] transition-all`}
                  onClick={() => handleGenerateTool(tool.id)}
                >
                  {tool.beta && (
                    <span className="absolute top-2 right-8 px-1.5 py-0.5 text-[10px] font-medium 
                                     bg-[#2a2a2a] text-gray-300 rounded">
                      Beta 版
                    </span>
                  )}
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      setActiveToolSettings(tool.id)
                    }}
                    className="absolute top-2 right-2 p-1 rounded hover:bg-white/10 
                               opacity-60 hover:opacity-100 transition-opacity"
                  >
                    <Pencil className="w-3.5 h-3.5 text-gray-400" />
                  </button>

                  <tool.icon className={`w-5 h-5 mb-2 ${tool.textColor}`} />
                  <p className={`text-sm font-medium ${tool.textColor}`}>{tool.label}</p>

                  {generatingTool === tool.id && (
                    <div className="absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center">
                      <Loader2 className="w-5 h-5 text-white animate-spin" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="border-t border-[#2a2a2a] my-4" />

            {/* 已生成的內容列表 */}
            <div className="space-y-2">
              {generatedContents.map((content) => (
                <div
                  key={content.id}
                  className="flex items-center gap-3 p-3 rounded-xl bg-[#252525] hover:bg-[#2a2a2a] 
                             cursor-pointer transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center flex-shrink-0">
                    {content.hasAudio ? (
                      <Music className="w-5 h-5 text-purple-400" />
                    ) : (
                      <FileText className="w-5 h-5 text-gray-400" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-200 truncate">{content.title}</p>
                    <p className="text-xs text-gray-500">
                      {content.sources > 0 && `${content.sources} 個來源 · `}{content.time}
                    </p>
                  </div>

                  {content.hasAudio && (
                    <button className="p-2 rounded-full bg-[#3a3a3a] hover:bg-[#4a4a4a] transition-colors">
                      <Play className="w-4 h-4 text-white" />
                    </button>
                  )}

                  <button className="p-2 rounded-full hover:bg-[#3a3a3a] transition-colors 
                                     opacity-0 group-hover:opacity-100">
                    <MoreVertical className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
              ))}

              <button className="w-full text-right text-sm text-gray-400 hover:text-gray-300 py-2 pr-2">
                更多
              </button>
            </div>
          </div>

          <div className="p-4 border-t border-[#2a2a2a]">
            <button className="w-full py-3 rounded-full border border-[#3a3a3a] 
                               hover:bg-[#252525] transition-colors
                               flex items-center justify-center gap-2">
              <FileText className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-300">新增記事</span>
            </button>
          </div>
        </aside>
      </div>

      {/* QA 查看彈窗 */}
      <AnimatePresence>
        {viewingQA && (
          <QAViewModal qa={viewingQA} onClose={() => setViewingQA(null)} />
        )}
      </AnimatePresence>

      {/* 工具設定彈窗 */}
      <AnimatePresence>
        {activeToolSettings && (
          <ToolSettingsModal 
            tool={studioTools.find(t => t.id === activeToolSettings)!}
            onClose={() => setActiveToolSettings(null)} 
            onGenerate={() => {
              handleGenerateTool(activeToolSettings)
              setActiveToolSettings(null)
            }}
          />
        )}
      </AnimatePresence>

      {/* 添加來源彈窗 */}
      <AnimatePresence>
        {showSourceModal && (
          <AddSourceModal onClose={() => setShowSourceModal(false)} />
        )}
      </AnimatePresence>
    </div>
  )
}

// QA 查看彈窗
function QAViewModal({ qa, onClose }: { qa: any; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-2xl max-h-[80vh] bg-[#1a1a1a] rounded-2xl border border-[#2a2a2a] shadow-xl overflow-hidden flex flex-col"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h2 className="text-lg font-medium text-white">{qa.title}</h2>
              <p className="text-sm text-gray-500">{qa.qaCount} 個問答</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium bg-cyan-500/20 text-cyan-400 rounded-full">
              <Lock className="w-3 h-3" />
              預設來源
            </span>
            <button onClick={onClose} className="p-2 rounded-full hover:bg-[#2a2a2a] transition-colors">
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-4">
            {qa.questions?.map((item: any, index: number) => (
              <div key={index} className="p-4 rounded-xl bg-[#252525] border border-[#3a3a3a]">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-medium text-blue-400">Q</span>
                  </div>
                  <p className="text-white font-medium">{item.q}</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-medium text-green-400">A</span>
                  </div>
                  <p className="text-gray-300">{item.a}</p>
                </div>
              </div>
            ))}
            
            {/* 顯示更多提示 */}
            <div className="text-center py-4">
              <p className="text-sm text-gray-500">
                共 {qa.qaCount} 個問答，顯示前 {qa.questions?.length || 0} 個
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

// 工具設定彈窗
function ToolSettingsModal({ 
  tool, 
  onClose, 
  onGenerate 
}: { 
  tool: typeof studioTools[0]
  onClose: () => void 
  onGenerate: () => void
}) {
  const [language, setLanguage] = useState('zh-TW')
  const [length, setLength] = useState('standard')
  const [style, setStyle] = useState('dialogue')

  const getSettingsForTool = () => {
    switch (tool.id) {
      case 'audio':
        return (
          <>
            <div className="mb-4">
              <label className="block text-sm text-gray-400 mb-2">語言</label>
              <select 
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#252525] border border-[#3a3a3a] 
                           text-white focus:outline-none focus:border-blue-500"
              >
                <option value="zh-TW">繁體中文</option>
                <option value="zh-CN">簡體中文</option>
                <option value="en">English</option>
                <option value="ja">日本語</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-sm text-gray-400 mb-2">長度</label>
              <select 
                value={length}
                onChange={(e) => setLength(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#252525] border border-[#3a3a3a] 
                           text-white focus:outline-none focus:border-blue-500"
              >
                <option value="short">簡短 (~3分鐘)</option>
                <option value="standard">標準 (~8分鐘)</option>
                <option value="detailed">詳細 (~15分鐘)</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-sm text-gray-400 mb-2">風格</label>
              <select 
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#252525] border border-[#3a3a3a] 
                           text-white focus:outline-none focus:border-blue-500"
              >
                <option value="dialogue">對話式（兩人討論）</option>
                <option value="lecture">講解式</option>
                <option value="summary">摘要式</option>
              </select>
            </div>
          </>
        )
      default:
        return (
          <div className="mb-4">
            <label className="block text-sm text-gray-400 mb-2">輸出格式</label>
            <select className="w-full px-4 py-3 rounded-xl bg-[#252525] border border-[#3a3a3a] text-white focus:outline-none focus:border-blue-500">
              <option>標準</option>
              <option>詳細</option>
              <option>精簡</option>
            </select>
          </div>
        )
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-md bg-[#1a1a1a] rounded-2xl border border-[#2a2a2a] shadow-xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a]">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${tool.color} 
                            flex items-center justify-center`}>
              <tool.icon className={`w-5 h-5 ${tool.textColor}`} />
            </div>
            <h2 className="text-lg font-medium text-white">{tool.label}設定</h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-[#2a2a2a] transition-colors">
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <div className="p-6">
          {getSettingsForTool()}
        </div>

        <div className="px-6 py-4 border-t border-[#2a2a2a] flex justify-end gap-3">
          <button 
            onClick={onClose} 
            className="px-5 py-2.5 rounded-xl text-gray-400 hover:bg-[#252525] font-medium transition-colors"
          >
            取消
          </button>
          <button 
            onClick={onGenerate}
            className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-medium
                       hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            生成
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

function SourceIcon({ type }: { type: 'pdf' | 'url' | 'youtube' | 'audio' }) {
  const config = {
    pdf: { icon: FileText, bg: 'bg-red-500/20', color: 'text-red-400' },
    url: { icon: Globe, bg: 'bg-blue-500/20', color: 'text-blue-400' },
    youtube: { icon: Youtube, bg: 'bg-red-500/20', color: 'text-red-400' },
    audio: { icon: Mic, bg: 'bg-green-500/20', color: 'text-green-400' },
  }
  
  const { icon: Icon, bg, color } = config[type]
  
  return (
    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${bg}`}>
      <Icon className={`w-4 h-4 ${color}`} />
    </div>
  )
}

function ChatMessage({ message, index }: { message: any; index: number }) {
  const isUser = message.role === 'user'
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className={`flex gap-3 ${isUser ? 'justify-end' : ''}`}
    >
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 
                        flex items-center justify-center flex-shrink-0">
          <Bot className="w-4 h-4 text-white" />
        </div>
      )}
      
      <div className={`group max-w-[80%] ${isUser ? 'order-first' : ''}`}>
        <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
          isUser 
            ? 'bg-blue-600 text-white rounded-br-md' 
            : 'bg-[#252525] text-gray-200 rounded-bl-md'
        }`}>
          <div className="whitespace-pre-wrap">{message.content}</div>
        </div>
        
        {!isUser && (
          <div className="flex items-center gap-1 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button onClick={handleCopy} className="p-1.5 rounded-lg hover:bg-[#252525] transition-colors">
              {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5 text-gray-500" />}
            </button>
          </div>
        )}
      </div>

      {isUser && (
        <div className="w-8 h-8 rounded-full bg-[#3a3a3a] flex items-center justify-center flex-shrink-0 
                        text-sm font-medium text-gray-300">
          你
        </div>
      )}
    </motion.div>
  )
}

function EmptyChatState({ 
  onSuggestionClick, 
  suggestions,
  isPreset 
}: { 
  onSuggestionClick: (q: string) => void 
  suggestions: string[]
  isPreset: boolean
}) {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center px-6">
      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${isPreset ? 'from-cyan-500/20 to-blue-600/20' : 'from-blue-500/20 to-cyan-500/20'} 
                      flex items-center justify-center mb-5`}>
        {isPreset ? (
          <Bot className="w-8 h-8 text-cyan-400" />
        ) : (
          <Sparkles className="w-8 h-8 text-blue-400" />
        )}
      </div>
      <h2 className="text-xl font-medium text-white mb-2">
        {isPreset ? '詢問 Glows.ai 知識機器人' : '開始與您的來源對話'}
      </h2>
      <p className="text-gray-500 mb-8 max-w-md">
        {isPreset 
          ? '我可以回答關於 Glows.ai 產品、定價、使用方式的問題'
          : '提出問題，獲取摘要，並深入了解您的資料'
        }
      </p>
      
      <div className="grid grid-cols-2 gap-3 max-w-lg w-full">
        {suggestions.map((q, i) => (
          <button
            key={i}
            onClick={() => onSuggestionClick(q)}
            className="p-4 rounded-xl bg-[#252525] border border-[#3a3a3a] 
                       hover:border-cyan-500/50 hover:bg-[#2a2a2a]
                       text-left transition-all"
          >
            <div className="flex items-start gap-2.5">
              <Lightbulb className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-gray-300">{q}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

function AddSourceModal({ onClose }: { onClose: () => void }) {
  const [activeType, setActiveType] = useState<string>('file')

  const sourceTypes = [
    { id: 'file', label: '文件上傳', icon: Upload },
    { id: 'url', label: '網站', icon: Globe },
    { id: 'paste', label: '貼上文字', icon: FileText },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-lg bg-[#1a1a1a] rounded-2xl border border-[#2a2a2a] shadow-xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a]">
          <h2 className="text-lg font-medium text-white">添加來源</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-[#2a2a2a] transition-colors">
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <div className="p-6">
          <div className="flex gap-2 p-1 bg-[#252525] rounded-xl mb-5">
            {sourceTypes.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveType(id)}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg 
                           text-sm font-medium transition-colors
                  ${activeType === id
                    ? 'bg-[#3a3a3a] text-white'
                    : 'text-gray-400 hover:text-white'
                  }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>

          {activeType === 'file' && (
            <div className="border-2 border-dashed border-[#3a3a3a] rounded-2xl p-10 
                            hover:border-blue-500/50 hover:bg-blue-500/5
                            transition-colors cursor-pointer text-center">
              <Upload className="w-10 h-10 mx-auto mb-3 text-gray-500" />
              <p className="font-medium text-gray-300 mb-1">拖放文件或點擊上傳</p>
              <p className="text-sm text-gray-500">PDF、TXT、Markdown</p>
            </div>
          )}

          {activeType === 'url' && (
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">網站網址</label>
              <input 
                type="url" 
                placeholder="https://example.com" 
                className="w-full px-4 py-3 rounded-xl bg-[#252525] border border-[#3a3a3a]
                           text-white placeholder-gray-500
                           focus:outline-none focus:border-blue-500 transition-all"
              />
            </div>
          )}

          {activeType === 'paste' && (
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">貼上文字</label>
              <textarea 
                placeholder="在此貼上您的文字內容..."
                rows={6}
                className="w-full px-4 py-3 rounded-xl bg-[#252525] border border-[#3a3a3a]
                           text-white placeholder-gray-500
                           focus:outline-none focus:border-blue-500 resize-none transition-all"
              />
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-[#2a2a2a] flex justify-end gap-3">
          <button 
            onClick={onClose} 
            className="px-5 py-2.5 rounded-xl text-gray-400 hover:bg-[#252525] font-medium transition-colors"
          >
            取消
          </button>
          <button className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-medium
                             hover:bg-blue-700 transition-colors">
            添加
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}
