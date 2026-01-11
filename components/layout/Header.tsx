'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  Settings,
  HelpCircle,
  Moon,
  Sun,
  LogOut,
  User,
  Sparkles,
  Bell,
  ChevronDown
} from 'lucide-react'

interface HeaderProps {
  showSearch?: boolean
  searchValue?: string
  onSearchChange?: (value: string) => void
}

export function Header({ showSearch = true, searchValue = '', onSearchChange }: HeaderProps) {
  const [showUserMenu, setShowUserMenu] = useState(false)

  return (
    <header className="sticky top-0 z-50 glass border-b border-nb-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <motion.div 
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.5 }}
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-nb-primary to-nb-accent 
                       flex items-center justify-center glow-primary"
          >
            <Sparkles className="w-5 h-5 text-white" />
          </motion.div>
          <div>
            <h1 className="font-display font-bold text-lg text-nb-text group-hover:text-nb-primary-light transition-colors">
              NotebookLM
            </h1>
            <p className="text-xs text-nb-text-muted">地端版</p>
          </div>
        </Link>

        {/* 搜索框 */}
        {showSearch && (
          <div className="flex-1 max-w-xl mx-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-nb-text-muted" />
              <input
                type="text"
                placeholder="搜尋筆記本..."
                value={searchValue}
                onChange={(e) => onSearchChange?.(e.target.value)}
                className="w-full bg-nb-surface border border-nb-border rounded-lg 
                           pl-12 pr-4 py-3 text-nb-text placeholder-nb-text-muted
                           focus:border-nb-primary focus:ring-2 focus:ring-nb-primary/20
                           transition-all duration-200"
              />
            </div>
          </div>
        )}

        {/* 右側按鈕 */}
        <div className="flex items-center gap-2">
          <button className="p-2.5 rounded-lg hover:bg-nb-surface-light transition-colors relative">
            <Bell className="w-5 h-5 text-nb-text-muted" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-nb-accent rounded-full" />
          </button>
          <button className="p-2.5 rounded-lg hover:bg-nb-surface-light transition-colors">
            <HelpCircle className="w-5 h-5 text-nb-text-muted" />
          </button>
          <button className="p-2.5 rounded-lg hover:bg-nb-surface-light transition-colors">
            <Settings className="w-5 h-5 text-nb-text-muted" />
          </button>
          
          {/* 用戶頭像 */}
          <div className="relative ml-2">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-nb-surface-light transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-nb-primary to-nb-accent 
                              flex items-center justify-center text-white font-medium text-sm">
                你
              </div>
              <ChevronDown className={`w-4 h-4 text-nb-text-muted transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {showUserMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-56 bg-nb-surface border border-nb-border 
                             rounded-xl shadow-xl overflow-hidden"
                >
                  <div className="p-3 border-b border-nb-border">
                    <p className="font-medium text-nb-text">本地用戶</p>
                    <p className="text-sm text-nb-text-muted">local@notebooklm.ai</p>
                  </div>
                  <div className="p-2">
                    <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg 
                                       text-nb-text-muted hover:text-nb-text hover:bg-nb-surface-light 
                                       transition-colors text-left">
                      <User className="w-4 h-4" />
                      個人設置
                    </button>
                    <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg 
                                       text-nb-text-muted hover:text-nb-text hover:bg-nb-surface-light 
                                       transition-colors text-left">
                      <Moon className="w-4 h-4" />
                      深色模式
                    </button>
                    <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg 
                                       text-nb-error hover:bg-nb-error/10 
                                       transition-colors text-left">
                      <LogOut className="w-4 h-4" />
                      登出
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  )
}

