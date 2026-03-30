import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import FeedbackWidget from './components/FeedbackWidget'
import Home from './pages/Home'
import Recorder from './pages/Recorder'
import Results from './pages/Results'

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/record" element={<Recorder />} />
          <Route path="/results" element={<Results />} />
        </Routes>
        <FeedbackWidget />
      </div>
    </Router>
  )
}