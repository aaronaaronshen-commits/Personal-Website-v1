'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

function SignatureName() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="relative inline-block">
      <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold mb-6 tracking-tight relative">
        <span className="relative inline-block">
          {/* Base text with metallic gradient - always visible */}
          <span
            className="block relative z-10"
            style={{
              background: 'linear-gradient(135deg, #00ffff 0%, #00d4ff 25%, #b8c5d6 50%, #e8eef5 75%, #ffffff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 20px rgba(0, 255, 255, 0.3))',
            }}
          >
            Aaron Shen
          </span>
          
          {/* Animated signature reveal effect */}
          <motion.span
            className="absolute inset-0 block z-20"
            initial={{ clipPath: 'inset(0 100% 0 0)' }}
            animate={isVisible ? { clipPath: 'inset(0 0% 0 0)' } : { clipPath: 'inset(0 100% 0 0)' }}
            transition={{ duration: 2.5, ease: [0.43, 0.13, 0.23, 0.96] }}
            style={{
              background: 'linear-gradient(135deg, #00ffff 0%, #00d4ff 15%, #4a90e2 30%, #b8c5d6 45%, #e8eef5 60%, #ffffff 75%, #00ffff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              backgroundSize: '300% 100%',
            }}
          >
            <motion.span
              animate={isVisible ? { 
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] 
              } : {}}
              transition={{ 
                duration: 4, 
                repeat: Infinity, 
                ease: 'linear',
                delay: 2.5
              }}
              className="block"
              style={{
                background: 'linear-gradient(135deg, #00ffff 0%, #00d4ff 15%, #4a90e2 30%, #b8c5d6 45%, #e8eef5 60%, #ffffff 75%, #00ffff 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                backgroundSize: '300% 100%',
              }}
            >
              Aaron Shen
            </motion.span>
          </motion.span>

          {/* Reflective highlight overlay - mirror-like shine */}
          <motion.div
            className="absolute inset-0 pointer-events-none z-30"
            initial={{ x: '-150%', skewX: -20 }}
            animate={isVisible ? { 
              x: ['-150%', '200%'],
            } : { x: '-150%' }}
            transition={{ 
              delay: 2.5,
              duration: 2,
              repeat: Infinity,
              repeatDelay: 4,
              ease: 'easeInOut'
            }}
            style={{
              background: 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.8) 30%, rgba(255, 255, 255, 0.9) 50%, rgba(255, 255, 255, 0.8) 70%, transparent 100%)',
              mixBlendMode: 'overlay',
              transform: 'skewX(-20deg)',
            }}
          />
        </span>
      </h1>
      
      {/* Glow effect - neon cyan glow */}
      <motion.div
        className="absolute inset-0 -z-10 blur-3xl"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isVisible ? { 
          opacity: [0, 0.6, 0.4],
          scale: [0.8, 1.1, 1]
        } : { opacity: 0, scale: 0.8 }}
        transition={{ delay: 1, duration: 2 }}
        style={{
          background: 'radial-gradient(circle, rgba(0, 255, 255, 0.5) 0%, rgba(0, 212, 255, 0.3) 50%, transparent 70%)',
        }}
      />
      
      {/* Secondary glow - polished steel reflection */}
      <motion.div
        className="absolute inset-0 -z-10 blur-2xl"
        initial={{ opacity: 0 }}
        animate={isVisible ? { 
          opacity: [0, 0.3, 0.2],
        } : { opacity: 0 }}
        transition={{ delay: 1.5, duration: 2 }}
        style={{
          background: 'radial-gradient(circle, rgba(184, 197, 214, 0.4) 0%, rgba(232, 238, 245, 0.2) 50%, transparent 70%)',
        }}
      />
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-6 sm:px-8 lg:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <SignatureName />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl sm:text-2xl lg:text-3xl text-gray-600 mb-8 font-light"
          >
            UCLA Economics Graduate
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg sm:text-xl text-gray-500 mb-12 max-w-2xl mx-auto font-light"
          >
            Specializing in accounting, finance, and data analytics
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a
              href="#about"
              className="px-8 py-3 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors font-medium text-sm"
            >
              Learn More
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border border-gray-300 text-gray-900 rounded-full hover:bg-gray-50 transition-colors font-medium text-sm"
            >
              Get in Touch
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-3 bg-gray-400 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}

