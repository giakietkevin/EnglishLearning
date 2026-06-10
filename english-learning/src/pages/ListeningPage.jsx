import { useState } from 'react'
import { useStore } from '@/store/useStore'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { speak } from '@/utils/speech'
import { Volume2, CheckCircle2, XCircle } from 'lucide-react'

export function ListeningPage() {
  const words = useStore((state) => state.words)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answer, setAnswer] = useState('')
  const [showResult, setShowResult] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)

  if (words.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500">
        Hãy thêm từ vựng vào sổ tay trước khi luyện Listening nhé.
      </div>
    )
  }

  // Shuffle logic could be added here, but for simplicity we just iterate
  const currentWord = words[currentIndex]
  // Mode: 0 = Listen and type word, 1 = Listen to example and type word
  const mode = currentWord.example ? Math.floor(Math.random() * 2) : 0

  const handleListen = () => {
    if (mode === 0) {
      speak(currentWord.english)
    } else {
      speak(currentWord.example)
    }
  }

  const checkAnswer = (e) => {
    e.preventDefault()
    if (!answer.trim()) return

    const correct = answer.toLowerCase().trim() === currentWord.english.toLowerCase().trim()
    setIsCorrect(correct)
    setShowResult(true)
  }

  const nextQuestion = () => {
    setCurrentIndex((prev) => (prev + 1) % words.length)
    setAnswer('')
    setShowResult(false)
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Luyện Nghe (Listening)</h2>
        <span className="text-slate-400">
          {currentIndex + 1} / {words.length}
        </span>
      </div>

      <Card className="p-8">
        <CardContent className="space-y-8 flex flex-col items-center">
          <div className="text-center">
            <p className="text-slate-400 mb-6">
              {mode === 0
                ? 'Nghe từ vựng và gõ lại chính xác'
                : 'Nghe câu ví dụ và tìm từ khóa chính'}
            </p>

            <Button
              onClick={handleListen}
              className="w-32 h-32 rounded-full shadow-lg hover:shadow-purple-500/20 transition-all hover:scale-105"
            >
              <Volume2 className="w-16 h-16" />
            </Button>
          </div>

          <form onSubmit={checkAnswer} className="w-full max-w-sm space-y-4">
            <Input
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Gõ từ bạn nghe được..."
              className="text-center text-xl h-14"
              disabled={showResult}
              autoFocus
            />

            {!showResult ? (
              <Button type="submit" className="w-full h-12 text-lg" disabled={!answer.trim()}>
                Kiểm tra
              </Button>
            ) : (
              <div className="space-y-6 animate-in fade-in zoom-in duration-300">
                <div className={`flex items-center justify-center p-4 rounded-lg border ${isCorrect ? 'bg-green-950/30 border-green-500/50 text-green-400' : 'bg-red-950/30 border-red-500/50 text-red-400'}`}>
                  {isCorrect ? (
                    <><CheckCircle2 className="w-6 h-6 mr-2" /> Chính xác!</>
                  ) : (
                    <><XCircle className="w-6 h-6 mr-2" /> Sai rồi. Đáp án đúng là: <strong>{currentWord.english}</strong></>
                  )}
                </div>

                <div className="text-center text-slate-300 p-4 bg-slate-900 rounded-lg">
                  <p className="text-sm text-slate-500 mb-1">Nghĩa tiếng Việt:</p>
                  <p className="font-medium text-lg">{currentWord.vietnamese}</p>

                  {mode === 1 && currentWord.example && (
                    <div className="mt-4 pt-4 border-t border-slate-800">
                      <p className="text-sm text-slate-500 mb-1">Câu vừa nghe:</p>
                      <p className="italic">{currentWord.example}</p>
                    </div>
                  )}
                </div>

                <Button onClick={nextQuestion} className="w-full h-12 text-lg">
                  Tiếp theo &rarr;
                </Button>
              </div>
            )}
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
