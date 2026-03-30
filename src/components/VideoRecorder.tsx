import React, { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Play, Square, Loader } from 'lucide-react'

interface VideoRecorderProps {
  onVideoRecorded: (blob: Blob) => void
}

export default function VideoRecorder({ onVideoRecorded }: VideoRecorderProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])

  const [isRecording, setIsRecording] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [cameraReady, setCameraReady] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const setupCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 640, height: 480, facingMode: 'user' },
          audio: true,
        })

        if (videoRef.current) {
          videoRef.current.srcObject = stream
          setCameraReady(true)
        }
      } catch (err: any) {
        setError(err.message || 'Failed to access camera')
      }
    }

    setupCamera()

    return () => {
      if (videoRef.current?.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks()
        tracks.forEach(track => track.stop())
      }
    }
  }, [])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime(t => t + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isRecording])

  const startRecording = () => {
    if (!videoRef.current?.srcObject) {
      setError('Camera not ready')
      return
    }

    chunksRef.current = []
    const stream = videoRef.current.srcObject as MediaStream

    const mediaRecorder = new MediaRecorder(stream, {
      mimeType: 'video/webm',
    })

    mediaRecorder.ondataavailable = (e) => {
      chunksRef.current.push(e.data)
    }

    mediaRecorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: 'video/webm' })
      onVideoRecorded(blob)
    }

    mediaRecorder.start()
    mediaRecorderRef.current = mediaRecorder
    setIsRecording(true)
    setRecordingTime(0)
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  if (!cameraReady) {
    return (
      <div className="p-12 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
        <p className="text-text-secondary font-medium">Requesting camera access...</p>
        {error && <p className="text-red-600 mt-2 text-sm">{error}</p>}
      </div>
    )
  }

  return (
    <div className="space-y-6 p-8">
      <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover"
        />

        {isRecording && (
          <motion.div
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="absolute top-4 right-4 flex items-center gap-2 bg-red-600 text-white px-3 py-2 rounded-full"
          >
            <div className="w-2 h-2 bg-white rounded-full" />
            <span className="font-semibold">{formatTime(recordingTime)}</span>
          </motion.div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        {!isRecording ? (
          <button
            onClick={startRecording}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-primary to-primary-dark text-white font-semibold rounded-lg hover:shadow-lg transition-all hover:scale-105 text-lg"
          >
            <Play size={24} />
            Start Recording
          </button>
        ) : (
          <button
            onClick={stopRecording}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-all text-lg"
          >
            <Square size={24} />
            Stop Recording
          </button>
        )}
      </div>

      <p className="text-sm text-text-secondary text-center">
        {isRecording
          ? 'Recording in progress... Keep your face in frame and look at the camera'
          : 'Click "Start Recording" when ready. Record for 5-10 seconds.'}
      </p>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  )
}