import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Star, Info } from 'lucide-react'

interface Haircut {
  name: string
  description: string
  style: string
  difficulty: 'Easy' | 'Moderate' | 'Complex'
  maintenance: string
  image: string
  tags: string[]
}

interface HaircutCardProps {
  haircut: Haircut
  rank: number
}

export default function HaircutCard({ haircut, rank }: HaircutCardProps) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [showDetails, setShowDetails] = useState(false)

  const difficultyColor = {
    Easy: 'bg-green-100 text-green-800',
    Moderate: 'bg-yellow-100 text-yellow-800',
    Complex: 'bg-red-100 text-red-800',
  }

  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: '0 20px 60px rgba(0,0,0,0.1)' }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-xl border border-border overflow-hidden hover:border-primary/30 transition-all"
    >
      {/* Image Section */}
      <div className="relative bg-gradient-to-br from-primary/10 to-accent/10 aspect-square overflow-hidden flex items-center justify-center">
        <img
          src={haircut.image}
          alt={haircut.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src = 'https://images.unsplash.com/photo-1599599810694-b5ac4dd77c59?w=400&h=400&fit=crop'
          }}
        />

        {/* Rank Badge */}
        <div className="absolute top-4 left-4 w-12 h-12 bg-gradient-to-r from-primary to-primary-dark rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
          #{rank}
        </div>

        {/* Favorite Button */}
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform"
        >
          <Heart
            size={20}
            className={isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'}
          />
        </button>
      </div>

      {/* Content Section */}
      <div className="p-6">
        <div className="mb-3 flex items-start justify-between">
          <h3 className="text-xl font-bold font-sora text-secondary flex-1">{haircut.name}</h3>
          <div className="flex items-center gap-1 text-accent ml-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} className="fill-accent" />
            ))}
          </div>
        </div>

        <p className="text-text-secondary text-sm mb-4 line-clamp-2">{haircut.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {haircut.tags.map((tag, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-surface text-xs font-medium text-primary rounded-full border border-primary/20"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Quick Info */}
        <div className="flex items-center justify-between py-3 border-t border-border">
          <div className="text-xs font-semibold text-text-secondary">
            Difficulty
          </div>
          <span
            className={`px-2 py-1 rounded text-xs font-semibold ${
              difficultyColor[haircut.difficulty]
            }`}
          >
            {haircut.difficulty}
          </span>
        </div>

        {/* Details Toggle */}
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="mt-4 w-full flex items-center justify-center gap-2 text-primary font-semibold hover:text-primary-dark transition-colors"
        >
          <Info size={16} />
          {showDetails ? 'Hide Details' : 'Show Details'}
        </button>

        {showDetails && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-4 p-4 bg-surface rounded-lg border border-border"
          >
            <div className="mb-3">
              <p className="text-xs font-semibold text-text-secondary mb-1">STYLE</p>
              <p className="text-sm text-text-primary">{haircut.style}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-text-secondary mb-1">MAINTENANCE</p>
              <p className="text-sm text-text-primary">{haircut.maintenance}</p>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}