import { useState, useEffect } from 'react'
import { useStore } from '@/store/useStore'
import { calculateNextReview, getDueCards } from '@/utils/spacedRepetition'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { speak } from '@/utils/speech'

export function FlashcardsPage() {
  const words = useStore((state) => state.words)
  const updateWord = useStore((state) => state.updateWord)

  const [dueCards, setDueCards] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [sessionComplete, setSessionComplete] = useState(false)

  useEffect(() => {
    // Initialize due cards when component mounts
    const due = getDueCards(words)
    // Shuffle cards
    setDueCards(due.sort(() => Math.random() - 0.5))
  }, [words])

  if (words.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500">
        Hãy thêm từ vựng vào sổ tay trước khi ôn tập nhé.
      </div>
    )
  }

  if (sessionComplete || dueCards.length === 0) {
    return (
      <div className="text-center py-16 space-y-6">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-3xl font-bold">Hoàn thành ôn tập!</h2>
        <p className="text-slate-400">
          Bạn đã ôn xong tất cả các từ cần thiết cho hôm nay.
        </p>
        <Button onClick={() => window.location.reload()}>
          Kiểm tra lại
        </Button>
      </div>
    )
  }

  const currentCard = dueCards[currentIndex]

  const handleScore = (quality) => {
    // Quality: 0=Khó quá/Quên, 3=Bình thường, 5=Rất dễ
    const result = calculateNextReview(currentCard, quality)
    updateWord(currentCard.id, result)

    // Move to next card
    if (currentIndex < dueCards.length - 1) {
      setIsFlipped(false)
      setCurrentIndex(curr => curr + 1)
    } else {
      setSessionComplete(true)
    }
  }

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Ôn tập thẻ nhớ (Spaced Repetition)</h2>
        <span className="text-slate-400 bg-slate-800 px-3 py-1 rounded-full text-sm">
          Còn {dueCards.length - currentIndex} thẻ
        </span>
      </div>

      {/* Flashcard container with perspective for 3D flip effect */}
      <div className="relative h-[400px] w-full" style={{ perspective: '1000px' }}>
        <div
          className="absolute inset-0 w-full h-full transition-transform duration-500 ease-in-out cursor-pointer"
          style={{
            transformStyle: 'preserve-3d',
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
          }}
          onClick={() => {
            if (!isFlipped) speak(currentCard.english)
            setIsFlipped(!isFlipped)
          }}
        >
          {/* Front of card */}
          <Card
            className="absolute inset-0 w-full h-full flex flex-col items-center justify-center p-8 text-center bg-slate-800 hover:bg-slate-750 transition-colors border-2 border-slate-700"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <h3 className="text-5xl font-bold text-slate-100 mb-4">{currentCard.english}</h3>
            {currentCard.pronunciation && (
              <p className="text-xl text-slate-400">/{currentCard.pronunciation}/</p>
            )}
            <p className="text-sm text-slate-500 mt-8 absolute bottom-6">Chạm để lật mặt sau</p>
          </Card>

          {/* Back of card */}
          <Card
            className="absolute inset-0 w-full h-full flex flex-col items-center justify-center p-8 text-center bg-purple-900/20 border-2 border-purple-500/50"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <h3 className="text-4xl font-bold text-purple-100 mb-6">{currentCard.vietnamese}</h3>

            {currentCard.example && (
              <div className="mt-4 p-4 bg-slate-900/50 rounded-lg w-full max-w-sm">
                <p className="text-slate-300 italic">{currentCard.example}</p>
              </div>
            )}

            <p className="text-sm text-slate-500 mt-8 absolute bottom-6">Chạm để lật mặt trước</p>
          </Card>
        </div>
      </div>

      {/* Controls - Only show when flipped */}
      {isFlipped && (
        <div className="flex gap-2 justify-center pt-6 animate-in fade-in slide-in-from-bottom-4">
          <Button variant="danger" className="flex-1 py-6 text-lg" onClick={(e) => { e.stopPropagation(); handleScore(1); }}>
            Quên (Lặp lại)
          </Button>
          <Button variant="outline" className="flex-1 py-6 text-lg border-yellow-500/50 text-yellow-500 hover:bg-yellow-500/10" onClick={(e) => { e.stopPropagation(); handleScore(3); }}>
            Khó (Nhớ mang máng)
          </Button>
          <Button className="flex-1 py-6 text-lg bg-green-600 hover:bg-green-700" onClick={(e) => { e.stopPropagation(); handleScore(5); }}>
            Dễ (Nhớ rõ)
          </Button>
        </div>
      )}
    </div>
  )
}
