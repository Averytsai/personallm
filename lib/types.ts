// 筆記本類型定義

export interface Notebook {
  id: string
  title: string
  description?: string
  sources: Source[]
  notes: Note[]
  chats: ChatMessage[]
  createdAt: Date
  updatedAt: Date
  starred: boolean
  color: string
}

export interface Source {
  id: string
  notebookId: string
  type: 'pdf' | 'url' | 'youtube' | 'audio' | 'text'
  title: string
  content?: string
  summary?: string
  url?: string
  fileSize?: number
  pageCount?: number
  duration?: number
  createdAt: Date
  status: 'processing' | 'ready' | 'error'
}

export interface Note {
  id: string
  notebookId: string
  title: string
  content: string
  pinned: boolean
  createdAt: Date
  updatedAt: Date
}

export interface ChatMessage {
  id: string
  notebookId: string
  role: 'user' | 'assistant'
  content: string
  sources?: string[] // 引用的來源 ID
  createdAt: Date
}

export interface AudioOverview {
  id: string
  notebookId: string
  title: string
  audioUrl?: string
  transcript?: string
  duration: number
  status: 'generating' | 'ready' | 'error'
  createdAt: Date
}

// UI 相關類型
export interface Tab {
  id: string
  label: string
  icon?: React.ComponentType<{ className?: string }>
}

export interface MenuItem {
  id: string
  label: string
  icon?: React.ComponentType<{ className?: string }>
  onClick?: () => void
  danger?: boolean
}

