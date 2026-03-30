import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Upload, AlertCircle } from 'lucide-react'
import VideoRecorder from '../components/VideoRecorder'
import { useFaceAnalysis } from '../hooks/useFaceAnalysis'

export default function Recorder() {
  const navigate = useNavigate()
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { analyzeFace } = useFaceAnalysis()

  const handleVideoRecorded = (blob: Blob) => {
    setRecordedBlob(blob)
    setError(null)
  }

  const handleAnalyze = async () => {
    if (!recordedBlob) {
      setError('Please record a video first')
      return
    }

    setIsAnalyzing(true)
    setError(null)

    try {
      const reader = new FileReader()
      reader.onload = async (e) => {
        const videoData = e.target?.result as string
        const analysisResult = await analyzeFace(videoData)

        // Store result in sessionStorage for Results page
        sessionStorage.setItem('hairAnalysis', JSON.stringify(analysisResult))

        navigate('/results', { state: { analysis: analysisResult } })
      }
      reader.readAsDataURL(recordedBlob)
    } catch (err: any) {
      setError(err.message || 'Failed to analyze video')
      setIsAnalyzing(false)
    }
  }

  const handleReset = () => {
    setRecordedBlob(null)
    setError(null)
  }

  return (
    <main className="min-h-screen bg-background py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-12 text-center"
        >
          <h1 className="text-4xl sm:text-5xl font-bold font-sora text-secondary mb-4">
            Record Your Face
          </h1>
          <p className="text-lg text-text-secondary">
            Record a 5-10 second video looking straight at the camera for best results
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-white rounded-2xl border border-border shadow-lg overflow-hidden mb-8"
        >
          {!recordedBlob ? (
            <VideoRecorder onVideoRecorded={handleVideoRecorded} />
          ) : (
            <div className="p-8">
              <div className="mb-6">
                <h2 className="text-2xl font-bold font-sora text-secondary mb-4">
                  ✓ Video Recorded Successfully
                </h2>
                <video
                  src={URL.createObjectURL(recordedBlob)}
                  controls
                  className="w-full rounded-lg bg-black mb-6"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleReset}
                  className="flex-1 px-6 py-3 border-2 border-border text-text-primary font-semibold rounded-lg hover:bg-surface transition-colors"
                >
                  Record Again
                </button>
                <button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-primary-dark text-white font-semibold rounded-lg hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isAnalyzing ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Upload size={20} />
                      Analyze & Get Recommendations
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </motion.div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-4 p-4 bg-red-50 border border-red-200 rounded-lg mb-8"
          >
            <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
            <div>
              <h3 className="font-semibold text-red-800">Error</h3>
              <p className="text-red-700">{error}</p>
            </div>
          </motion.div>
        )}

        {/* Tips Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="bg-surface rounded-xl border border-border p-6"
        >
          <h3 className="text-lg font-bold font-sora text-secondary mb-4">Tips for Best Results</h3>
          <ul className="space-y-3 text-text-secondary">
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold mt-0.5">•</span>
              <span>Find good natural lighting that clearly shows your face shape</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold mt-0.5">•</span>
              <span>Keep your hair off your face as much as possible</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold mt-0.5">•</span>
              <span>Record 5-10 seconds looking straight at the camera</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold mt-0.5">•</span>
              <span>Ensure your entire face is visible in the frame</span>
            </li>
          </ul>
        </motion.div>
      </div>
    </main>
  )
}