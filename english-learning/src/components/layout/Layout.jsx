import { NavLink } from 'react-router-dom'
import { BookOpen, Headphones, Mic, CreditCard, Download, Upload } from 'lucide-react'
import { Button } from '../ui/Button'
import { exportToJSON, importFromJSON } from '@/utils/storage'
import { useStore } from '@/store/useStore'

export function Layout({ children }) {
  const exportData = useStore((state) => state.exportData)
  const importData = useStore((state) => state.importData)

  const handleExport = () => {
    const data = exportData()
    exportToJSON(data)
  }

  const handleImport = async () => {
    try {
      const data = await importFromJSON()
      importData(data)
      alert('Dữ liệu đã được nhập thành công!')
    } catch (error) {
      alert('Lỗi khi nhập dữ liệu: ' + error.message)
    }
  }

  const navItems = [
    { to: '/', icon: BookOpen, label: 'Từ vựng' },
    { to: '/listening', icon: Headphones, label: 'Listening' },
    { to: '/speaking', icon: Mic, label: 'Speaking' },
    { to: '/flashcards', icon: CreditCard, label: 'Flashcards' },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="w-8 h-8 text-purple-500" />
              <h1 className="text-2xl font-bold text-slate-100">EnglishMate</h1>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={handleExport}>
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button variant="ghost" size="sm" onClick={handleImport}>
                <Upload className="w-4 h-4 mr-2" />
                Import
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="flex gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-3 rounded-t-lg transition-colors ${
                    isActive
                      ? 'bg-slate-800 text-purple-400 border-b-2 border-purple-500'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-900/50 py-4">
        <div className="container mx-auto px-4 text-center text-slate-500 text-sm">
          EnglishMate © 2026 - Tự học tiếng Anh hiệu quả
        </div>
      </footer>
    </div>
  )
}
