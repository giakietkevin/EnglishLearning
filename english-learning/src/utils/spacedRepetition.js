/**
 * Simple Spaced Repetition Algorithm (SM-2 simplified)
 *
 * quality: 0-5 (0=terrible, 5=perfect)
 *   0-2: Again (failed)
 *   3: Hard
 *   4: Good
 *   5: Easy
 */

export function calculateNextReview(card, quality) {
  let { repetitions = 0, easeFactor = 2.5, interval = 0 } = card

  if (quality < 3) {
    // Failed - reset
    repetitions = 0
    interval = 1
  } else {
    // Passed
    if (repetitions === 0) {
      interval = 1
    } else if (repetitions === 1) {
      interval = 6
    } else {
      interval = Math.round(interval * easeFactor)
    }
    repetitions += 1
  }

  // Update ease factor
  easeFactor = Math.max(
    1.3,
    easeFactor + 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)
  )

  const nextReview = new Date()
  nextReview.setDate(nextReview.getDate() + interval)

  return {
    repetitions,
    easeFactor: Math.round(easeFactor * 100) / 100,
    interval,
    nextReview: nextReview.toISOString(),
    lastReview: new Date().toISOString(),
  }
}

export function isDueForReview(card) {
  if (!card.nextReview) return true
  return new Date(card.nextReview) <= new Date()
}

export function getDueCards(words) {
  return words.filter((w) => isDueForReview(w))
}
