import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Camera, Sparkles, CheckCircle, ArrowRight } from 'lucide-react'

export default function Home() {
  const features = [
    {
      icon: Camera,
      title: 'Record Your Face',
      description: 'Simple 5-10 second video recording to capture your unique features.',
    },
    {
      icon: Sparkles,
      title: 'AI Analysis',
      description: 'Advanced face shape detection analyzes your facial structure in real-time.',
    },
    {
      icon: CheckCircle,
      title: 'Perfect Match',
      description: 'Get personalized haircut recommendations tailored to your face shape.',
    },
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.2 },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } },
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-center mb-12"
          >
            <div className="inline-block mb-6 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
              <span className="text-sm font-semibold text-primary">✨ AI-Powered Hair Matching</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold font-sora text-secondary mb-6 leading-tight">
              Find Your{' '}
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Perfect Haircut
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto mb-8 leading-relaxed">
              Upload a video of your face, and our AI analyzes your face shape to recommend haircuts that will look amazing on you. In seconds, not hours.
            </p>

            <Link
              to="/record"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-primary-dark text-white text-lg font-semibold rounded-lg hover:shadow-lg transition-all duration-200 hover:scale-105"
            >
              Get Started <ArrowRight size={20} />
            </Link>
          </motion.div>

          {/* Hero Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-16 rounded-2xl overflow-hidden shadow-xl bg-surface"
          >
            <div className="aspect-video flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10 border border-border">
              <div className="text-center">
                <Camera size={64} className="mx-auto text-primary/30 mb-4" />
                <p className="text-text-secondary font-medium">Your video will appear here</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, margin: '-80px' }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold font-sora text-secondary mb-4">
              How It Works
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Three simple steps to your perfect haircut recommendation
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-100px' }}
            className="grid md:grid-cols-3 gap-8"
          >
            {features.map((feature, idx) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={idx}
                  variants={item}
                  className="p-8 bg-white rounded-xl border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
                >
                  <div className="mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                    <Icon size={28} className="text-primary" />
                  </div>
                  <h3 className="text-xl font-bold font-sora text-secondary mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    {feature.description}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary">
                    Step {idx + 1}
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-80px' }}
          className="max-w-4xl mx-auto bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl border border-primary/20 p-12 text-center"
        >
          <h2 className="text-4xl font-bold font-sora text-secondary mb-4">
            Ready for Your Transformation?
          </h2>
          <p className="text-lg text-text-secondary mb-8 max-w-2xl mx-auto">
            Join thousands of users who've found their perfect haircut with HairFit
          </p>
          <Link
            to="/record"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-primary-dark text-white text-lg font-semibold rounded-lg hover:shadow-lg transition-all duration-200 hover:scale-105"
          >
            Start Recording <Camera size={20} />
          </Link>
        </motion.div>
      </section>
    </main>
  )
}