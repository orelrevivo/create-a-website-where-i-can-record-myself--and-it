interface FeedbackEntry {
  id: string
  email: string
  message: string
  timestamp: number
}

const FEEDBACK_KEY = 'hairfit_feedback'

export function saveFeedback(email: string, message: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const feedback = localStorage.getItem(FEEDBACK_KEY)
      const entries: FeedbackEntry[] = feedback ? JSON.parse(feedback) : []

      entries.push({
        id: Date.now().toString(),
        email,
        message,
        timestamp: Date.now(),
      })

      localStorage.setItem(FEEDBACK_KEY, JSON.stringify(entries))
      resolve()
    }, 500)
  })
}

export function getFeedbackCount(): number {
  const feedback = localStorage.getItem(FEEDBACK_KEY)
  return feedback ? JSON.parse(feedback).length : 0
}

export function getAllFeedback(): FeedbackEntry[] {
  const feedback = localStorage.getItem(FEEDBACK_KEY)
  return feedback ? JSON.parse(feedback) : []
}

export function clearFeedback(): void {
  localStorage.removeItem(FEEDBACK_KEY)
}