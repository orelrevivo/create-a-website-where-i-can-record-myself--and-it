export interface VideoRecordingState {
  isRecording: boolean
  recordingTime: number
  cameraReady: boolean
}

export interface HaircutRecommendation {
  name: string
  description: string
  style: string
  difficulty: 'Easy' | 'Moderate' | 'Complex'
  maintenance: string
  image: string
  tags: string[]
}

export interface AnalysisResult {
  faceShape: string
  confidence: number
  timestamp: number
}