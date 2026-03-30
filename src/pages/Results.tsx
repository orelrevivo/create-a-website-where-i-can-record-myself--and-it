import React, { useEffect, useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Download } from 'lucide-react'
import HaircutCard from '../components/HaircutCard'
import { getHaircutsForFaceShape, FaceAnalysis } from '../lib/haircuts'

export default function Results() {
  const location = useLocation()
  const [analysis, setAnalysis] = useState<FaceAnalysis | null>(null)
  const [recommendations, setRecommendations] = useState<any[]>([])

  useEffect(() => {
    let analysisData = location.state?.analysis

    if (!analysisData) {
      analysisData = sessionStorage.getItem('hairAnalysis')
      if (analysisData) {
        analysisData = JSON.parse(analysisData)
      }
    }

    if (analysisData) {
      setAnalysis(analysisData)
      const recs = getHaircutsForFaceShape(analysisData.faceShape)
      setRecommendations(recs)
    }
  }, [location])

  if (!analysis) {
    return (
      <main className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-text-secondary mb-6">No analysis data found</p>
          <Link
            to="/record"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-primary-dark text-white font-semibold rounded-lg hover:shadow-lg transition-all"
          >
            <ArrowLeft size={20} />
            Go Back to Recording
          </Link>
        </div>
      </main>
    )
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } },
  }

  return (
    <main className="min-h-screen bg-background py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <Link
            to="/record"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-dark font-semibold transition-colors"
          >
            <ArrowLeft size={20} />
            Try Another Video
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl border border-primary/20 p-8 mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-bold font-sora text-secondary mb-4">
            Your Perfect Haircuts
          </h1>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-xl text-text-secondary">
                <span className="font-semibold text-primary capitalize">{analysis.faceShape}</span>{' '}
                face shape detected
              </p>
              <p className="text-text-secondary mt-2">
                Confidence: <span className="font-semibold">{Math.round(analysis.confidence * 100)}%</span>
              </p>
            </div>
            <button className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-border text-text-primary font-semibold rounded-lg hover:bg-surface transition-colors">
              <Download size={20} />
              Save Recommendations
            </button>
          </div>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {recommendations.map((haircut, idx) => (
            <motion.div key={idx} variants={item}>
              <HaircutCard haircut={haircut} rank={idx + 1} />
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: '-80px' }}
          className="bg-surface rounded-xl border border-border p-8"
        >
          <h2 className="text-2xl font-bold font-sora text-secondary mb-6">Tips for Your Haircut</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold text-secondary mb-2">Consultation</h3>
              <p className="text-text-secondary">
                Show these recommendations to your barber or stylist for the best results.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-secondary mb-2">Maintenance</h3>
              <p className="text-text-secondary">
                Ask your stylist how often to get trims to maintain your chosen style.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-secondary mb-2">Styling Products</h3>
              <p className="text-text-secondary">
                Some cuts require specific products for the best look. Discuss with your stylist.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-secondary mb-2">Hair Texture</h3>
              <p className="text-text-secondary">
                Consider your hair type and texture when choosing. Not all styles work for all hair.
              </p>
            </div>
          </div>
        </motion.div>

        <div className="mt-12 text-center">
          <Link
            to="/record"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-primary-dark text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-200 hover:scale-105"
          >
            Analyze Another Face
          </Link>
        </div>
      </div>
    </main>
  )
}