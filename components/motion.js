'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

// Fade In
export function FadeIn({ children, delay = 0, duration = 0.6, y = 30, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Fade In From Left
export function FadeInLeft({ children, delay = 0, duration = 0.6, x = -50, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, x }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Fade In From Right
export function FadeInRight({ children, delay = 0, duration = 0.6, x = 50, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, x }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Scale In
export function ScaleIn({ children, delay = 0, duration = 0.5, scale = 0.8, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Slide Up
export function SlideUp({ children, delay = 0, duration = 0.6, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Stagger Children Container
export function StaggerContainer({ children, staggerChildren = 0.1, delayChildren = 0, className = '' }) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren, delayChildren } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Stagger Item
export function StaggerItem({ children, className = '' }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Hover Card
export function HoverCard({ children, className = '', scale = 1.03, y = -8, rotateX = 0, rotateY = 0 }) {
  return (
    <motion.div
      whileHover={{ scale, y, rotateX, rotateY }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Animated Counter
export function AnimatedCounter({ value, duration = 2, className = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!inView) return
    let start = 0
    const end = value
    const durationMs = duration * 1000
    const increment = end / (durationMs / 16)
    
    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.ceil(start))
      }
    }, 16)
    
    return () => clearInterval(timer)
  }, [inView, value, duration])

  return (
    <span ref={ref} className={className}>{count}</span>
  )
}

// Magnetic Button
export function MagneticButton({ children, className = '', strength = 0.3 }) {
  const ref = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouse = (e) => {
    const { clientX, clientY } = e
    const { width, height, left, top } = ref.current.getBoundingClientRect()
    const x = clientX - left - width / 2
    const y = clientY - top - height / 2
    setPosition({ x: x * strength, y: y * strength })
  }

  const reset = () => setPosition({ x: 0, y: 0 })

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Text Reveal (word by word)
export function TextReveal({ text, className = '', delay = 0, stagger = 0.05 }) {
  const words = text.split(' ')
  
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className={`flex flex-wrap gap-x-2 ${className}`}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={{
            hidden: { opacity: 0, y: 50, rotateX: -90 },
            visible: { 
              opacity: 1, y: 0, rotateX: 0,
              transition: { duration: 0.5, delay: delay + i * stagger, ease: 'easeOut' }
            },
          }}
          className="inline-block"
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  )
}

// Parallax Scroll
export function ParallaxScroll({ children, speed = 0.5, className = '' }) {
  const [y, setY] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect()
        const scrolled = window.scrollY
        setY(scrolled * speed)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [speed])

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  )
}

// Floating Element
export function FloatingElement({ children, duration = 3, delay = 0, className = '' }) {
  return (
    <motion.div
      animate={{ y: [0, -20, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Glow Button
export function GlowButton({ children, className = '', onClick, href = null }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const ref = useRef(null)

  const handleMouse = (e) => {
    const rect = ref.current.getBoundingClientRect()
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  const Comp = href ? motion.a : motion.button

  return (
    <Comp
      ref={ref}
      onMouseMove={handleMouse}
      onClick={onClick}
      href={href}
      className={`relative overflow-hidden ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      style={{
        '--mouse-x': `${mousePos.x}px`,
        '--mouse-y': `${mousePos.y}px`,
      }}
    >
      <span
        className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.2), transparent 40%)`,
        }}
      />
      <span className="relative z-10">{children}</span>
    </Comp>
  )
}

// Animated Background Gradient
export function AnimatedGradient({ className = '' }) {
  return (
    <motion.div
      className={`absolute inset-0 ${className}`}
      animate={{
        background: [
          'linear-gradient(135deg, #DC2626, #F59E0B, #3B82F6)',
          'linear-gradient(135deg, #F59E0B, #3B82F6, #8B5CF6)',
          'linear-gradient(135deg, #8B5CF6, #DC2626, #F59E0B)',
          'linear-gradient(135deg, #DC2626, #F59E0B, #3B82F6)',
        ],
      }}
      transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
    />
  )
}

export { motion, AnimatePresence }
