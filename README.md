# NotebookLM 地端版 📚✨

一個仿照 [Google NotebookLM](https://notebooklm.google.com/) 設計的本地運行知識管理助手。

![NotebookLM 地端版](https://img.shields.io/badge/版本-0.1.0-blue)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4)

## ✨ 功能特色

### 📖 筆記本管理
- 創建多個筆記本，分類管理不同主題的知識
- 支持加星標記重要筆記本
- 搜索和篩選功能

### 📁 多來源支持
- **PDF / 文檔** - 上傳 PDF、Word、TXT 文件
- **網頁連結** - 貼上 URL 自動抓取內容
- **YouTube** - 導入影片字幕進行分析
- **音頻** - 上傳音頻文件進行轉錄

### 💬 AI 智能對話
- 基於您上傳的來源進行問答
- 智能摘要和重點整理
- 建議問題引導探索
- 引用來源回答

### 📝 筆記功能
- 創建和編輯筆記
- 置頂重要筆記
- Markdown 支持

### 🎙️ 音頻概覽 (Studio)
- 將來源轉換為播客風格音頻
- 自訂語言、時長、風格
- 隨時收聽學習

## 🚀 快速開始

### 環境要求

- Node.js 18.x 或更高版本
- npm 或 yarn

### 安裝步驟

```bash
# 1. 進入專案目錄
cd notebooklm地端版

# 2. 安裝依賴
npm install

# 3. 啟動開發服務器
npm run dev

# 4. 打開瀏覽器訪問
# http://localhost:3000
```

## 📁 專案結構

```
notebooklm地端版/
├── app/                    # Next.js App Router
│   ├── globals.css         # 全局樣式
│   ├── layout.tsx          # 根佈局
│   ├── page.tsx            # 首頁 - 筆記本列表
│   └── notebook/
│       └── [id]/
│           └── page.tsx    # 筆記本詳情頁
├── components/
│   ├── layout/             # 佈局組件
│   │   └── Header.tsx
│   └── ui/                 # UI 組件
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Input.tsx
│       └── Modal.tsx
├── lib/
│   ├── hooks/              # 自定義 Hooks
│   ├── types.ts            # TypeScript 類型定義
│   └── utils.ts            # 工具函數
├── package.json
├── tailwind.config.js      # Tailwind 配置
└── tsconfig.json           # TypeScript 配置
```

## 🎨 設計系統

### 配色方案

| 顏色 | 值 | 用途 |
|-----|-----|-----|
| 背景 | `#1a1a2e` | 頁面背景 |
| 表面 | `#16213e` | 卡片、側邊欄 |
| 主色 | `#7c3aed` | 按鈕、強調 |
| 強調 | `#f472b6` | 漸變、圖標 |
| 文字 | `#e2e8f0` | 主要文字 |
| 次要文字 | `#94a3b8` | 描述、提示 |

### 字體

- **顯示字體**: Outfit
- **正文字體**: Noto Sans TC

### 動效

- 使用 Framer Motion 實現流暢動畫
- 卡片懸浮效果
- 頁面過渡動畫
- 彈窗動畫

## 🛠️ 技術棧

- **框架**: [Next.js 14](https://nextjs.org/) (App Router)
- **語言**: [TypeScript](https://www.typescriptlang.org/)
- **樣式**: [Tailwind CSS](https://tailwindcss.com/)
- **動畫**: [Framer Motion](https://www.framer.com/motion/)
- **圖標**: [Lucide Icons](https://lucide.dev/)

## 📋 開發計劃

### Phase 1 - UI 實現 ✅
- [x] 筆記本列表頁面
- [x] 筆記本詳情頁面
- [x] 來源管理側邊欄
- [x] 聊天界面
- [x] 筆記功能
- [x] Studio 音頻概覽

### Phase 2 - 後端整合 (計劃中)
- [ ] 本地數據庫 (SQLite)
- [ ] 文件上傳和解析
- [ ] 本地 AI 模型整合 (Ollama)
- [ ] 向量數據庫 (ChromaDB)

### Phase 3 - 進階功能 (計劃中)
- [ ] 語音轉文字
- [ ] PDF 閱讀器
- [ ] 匯出功能
- [ ] 多語言支持

## 📄 授權

MIT License

## 🙏 致謝

此專案受 [Google NotebookLM](https://notebooklm.google.com/) 啟發，僅供學習和研究使用。

