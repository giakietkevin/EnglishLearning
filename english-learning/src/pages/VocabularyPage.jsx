import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useStore } from '@/store/useStore'
import { VOCABULARY_SETS } from '@/data/vocabularySets'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input, Textarea } from '@/components/ui/Input'
import { speak } from '@/utils/speech'

export function VocabularyPage() {
  const words = useStore((state) => state.words)
  const addWord = useStore((state) => state.addWord)
  const deleteWord = useStore((state) => state.deleteWord)

  const [showAddForm, setShowAddForm] = useState(false)
  const [newWord, setNewWord] = useState({
    english: '',
    vietnamese: '',
    pronunciation: '',
    example: '',
    category: 'custom'
  })

  const handleAddSubmit = (e) => {
    e.preventDefault()
    if (!newWord.english || !newWord.vietnamese) return
    addWord(newWord)
    setNewWord({ english: '', vietnamese: '', pronunciation: '', example: '', category: 'custom' })
    setShowAddForm(false)
  }

  const addFromSet = (setId) => {
    const set = VOCABULARY_SETS[setId]
    if (!set) return
    set.words.forEach(word => {
      // Check if word already exists to avoid duplicates
      if (!words.find(w => w.english.toLowerCase() === word.english.toLowerCase())) {
        addWord(word)
      }
    })
    alert(`Đã thêm từ vựng từ bộ "${set.name}"`)
  }

  return (
    <div className="space-y-8">
      {/* Pre-built sets */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Thêm từ bộ có sẵn</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.values(VOCABULARY_SETS).map((set) => (
            <Card key={set.id}>
              <CardHeader>
                <CardTitle>{set.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-400 mb-4">{set.description}</p>
                <Button onClick={() => addFromSet(set.id)} className="w-full">
                  <Plus className="w-4 h-4 mr-2" /> Thêm {set.words.length} từ
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Word List */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Sổ từ vựng của bạn ({words.length} từ)</h2>
          <Button onClick={() => setShowAddForm(!showAddForm)}>
            <Plus className="w-4 h-4 mr-2" /> Thêm từ mới
          </Button>
        </div>

        {showAddForm && (
          <Card className="mb-6 border-purple-500/50">
            <CardHeader>
              <CardTitle>Thêm từ vựng mới</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Tiếng Anh *</label>
                    <Input
                      value={newWord.english}
                      onChange={(e) => setNewWord({...newWord, english: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Nghĩa Tiếng Việt *</label>
                    <Input
                      value={newWord.vietnamese}
                      onChange={(e) => setNewWord({...newWord, vietnamese: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Phiên âm</label>
                    <Input
                      value={newWord.pronunciation}
                      onChange={(e) => setNewWord({...newWord, pronunciation: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Chủ đề</label>
                    <Input
                      value={newWord.category}
                      onChange={(e) => setNewWord({...newWord, category: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Câu ví dụ</label>
                  <Textarea
                    value={newWord.example}
                    onChange={(e) => setNewWord({...newWord, example: e.target.value})}
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="ghost" onClick={() => setShowAddForm(false)}>
                    Hủy
                  </Button>
                  <Button type="submit">Lưu từ vựng</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {words.length === 0 ? (
          <div className="text-center py-12 text-slate-500 bg-slate-900/30 rounded-xl border border-slate-800 border-dashed">
            Chưa có từ vựng nào. Hãy thêm từ các bộ có sẵn hoặc tự thêm từ mới!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {words.map((word) => (
              <Card key={word.id} className="relative group">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-slate-100">{word.english}</h3>
                      {word.pronunciation && (
                        <p className="text-sm text-slate-400">/{word.pronunciation}/</p>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => speak(word.english)}
                      className="text-purple-400 hover:text-purple-300 rounded-full h-8 w-8"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>
                    </Button>
                  </div>
                  <p className="text-lg font-medium text-slate-300 mb-4">{word.vietnamese}</p>

                  {word.example && (
                    <div className="bg-slate-800/50 p-3 rounded-lg text-sm mb-4">
                      <span className="text-slate-400 italic">Ex: </span>
                      <span className="text-slate-300">{word.example}</span>
                    </div>
                  )}

                  <div className="flex justify-between items-center mt-4">
                    <span className="text-xs px-2 py-1 bg-slate-800 text-slate-400 rounded-full">
                      {word.category}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteWord(word.id)}
                      className="text-red-400 hover:text-red-300 hover:bg-red-950/30 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      Xóa
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
