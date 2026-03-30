import React from 'react'
import { Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-border shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="p-2 bg-gradient-to-br from-primary to-primary-dark rounded-lg group-hover:shadow-lg transition-shadow">
            <Sparkles size={24} className="text-white" />
          </div>
          <span className="text-xl font-bold font-sora text-secondary">HairFit</span>
        </Link>

        <div className="hidden sm:flex items-center gap-8">
          <Link
            to="/record"
            className="text-text-secondary hover:text-primary font-medium transition-colors"
          >
            Get Recommendation
          </Link>
          <Link
            to="/"
            className="text-text-secondary hover:text-primary font-medium transition-colors"
          >
            How It Works
          </Link>
        </div>

        <Link
          to="/record"
          className="px-6 py-2 bg-gradient-to-r from-primary to-primary-dark text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-200 hover:scale-105"
        >
          Start Now
        </Link>
      </div>
    </motion.nav>
  )
}