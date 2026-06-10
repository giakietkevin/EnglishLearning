import { useState } from 'react'
import { useStore } from '@/store/useStore'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { speak, startListening, stopListening, comparePronunciation } from '@/utils/speech'
import { Mic, Square, Play, Volume2 } from 'lucide-react'

export function SpeakingPage() {
  const words = useStore((state) => state.words)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isRecording, setIsRecording] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [score, setScore] = useState(null)
  const [wordMatches, setWordMatches] = useState([])

  if (words.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500">
        Hãy thêm từ vựng vào sổ tay trước khi luyện Speaking nhé.
      </div>
    )
  }

  const currentWord = words[currentIndex]
  const targetText = currentWord.example || currentWord.english

  const nextItem = () => {
    setCurrentIndex((prev) => (prev + 1) % words.length)
    resetState()
  }

  const prevItem = () => {
    setCurrentIndex((prev) => (prev - 1 + words.length) % words.length)
    resetState()
  }

  const resetState = () => {
    setTranscript('')
    setScore(null)
    setWordMatches([])
    stopListening()
    setIsRecording(false)
  }

  const handleListen = () => {
    speak(targetText)
  }

  const toggleRecording = () => {
    if (isRecording) {
      stopListening()
      setIsRecording(false)
    } else {
      setTranscript('')
      setScore(null)
      try {
        startListening(
          (text, isFinal) => {
            setTranscript(text)
            if (isFinal) {
              const result = comparePronunciation(targetText, text)
              setScore(result.score)
              setWordMatches(result.matches)
              setIsRecording(false)
            }
          },
          () => setIsRecording(false)
        )
        setIsRecording(true)
      } catch (e) {
        alert('Trình duyệt không hỗ trợ nhận diện giọng nói hoặc chưa cấp quyền Mic.')
      }
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Luyện Phát Âm (Speaking)</h2>
        <span className="text-slate-400">
          {currentIndex + 1} / {words.length}
        </span>
      </div>

      <Card className="text-center p-8">
        <CardContent className="space-y-8">
          <div>
            <h3 className="text-3xl font-bold text-slate-100 mb-2">{targetText}</h3>
            <p className="text-xl text-slate-400">{currentWord.vietnamese}</p>
          </div>

          <div className="flex justify-center gap-4">
            <Button variant="outline" size="lg" onClick={handleListen}>
              <Volume2 className="w-5 h-5 mr-2" /> Nghe mẫu
            </Button>

            <Button
              size="lg"
              variant={isRecording ? 'danger' : 'default'}
              onClick={toggleRecording}
              className={isRecording ? 'animate-pulse' : ''}
            >
              {isRecording ? (
                <><Square className="w-5 h-5 mr-2" /> Dừng thu</>
              ) : (
                <><Mic className="w-5 h-5 mr-2" /> Bắt đầu đọc</>
              )}
            </Button>
          </div>

          {transcript && (
            <div className="mt-8 p-6 bg-slate-950 rounded-xl border border-slate-800">
              <h4 className="text-sm font-medium text-slate-400 mb-2">Bạn vừa đọc:</h4>
              <p className="text-lg italic text-slate-300">"{transcript}"</p>

              {score !== null && (
                <div className="mt-6">
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <div className="text-4xl font-bold">
                      <span className={score >= 80 ? 'text-green-500' : score >= 50 ? 'text-yellow-500' : 'text-red-500'}>
                        {score}%
                      </span>
                    </div>
                    <div className="text-left text-sm text-slate-400">
                      {score >= 80 ? 'Tuyệt vời!' : score >= 50 ? 'Khá tốt, cố gắng thêm nhé!' : 'Cần luyện tập thêm.'}
                    </div>
                  </div>

                  <div className="flex flex-wrap justify-center gap-2 mt-4">
                    {wordMatches.map((m, i) => (
                      <span
                        key={i}
                        className={`px-2 py-1 rounded ${m.correct ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}
                      >
                        {m.word}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="flex justify-between mt-8 pt-8 border-t border-slate-800">
            <Button variant="ghost" onClick={prevItem}>&larr; Câu trước</Button>
            <Button variant="ghost" onClick={nextItem}>Câu tiếp &rarr;</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
