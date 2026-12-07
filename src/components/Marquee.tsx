import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  type AnimationPlaybackControls,
} from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

type MarqueeProps = {
  items: string[]
  className?: string
  duration?: number
  reverse?: boolean
}

export function Marquee({
  items,
  className = '',
  duration = 22,
  reverse = false,
}: MarqueeProps) {
  const row = items.join(' * ')
  const x = useMotionValue(reverse ? '-50%' : '0%')
  const controls = useRef<AnimationPlaybackControls | null>(null)
  const reduced = useReducedMotion()
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (reduced) return
    controls.current = animate(x, reverse ? ['-50%', '0%'] : ['0%', '-50%'], {
      duration,
      ease: 'linear',
      repeat: Infinity,
    })
    if (paused) controls.current.pause()
    return () => controls.current?.stop()
  }, [x, duration, reverse, row, reduced, paused])

  return (
    <div
      className={`marquee ${className}`}
      onMouseEnter={() => controls.current?.pause()}
      onMouseLeave={() => {
        if (!paused) controls.current?.play()
      }}
    >
      <motion.div className="marquee__track" style={{ x }} aria-hidden="true">
        <span className="marquee__row">{row}</span>
        <span className="marquee__row">{row}</span>
        <span className="marquee__row">{row}</span>
        <span className="marquee__row">{row}</span>
      </motion.div>
      {!reduced && (
        <button
          type="button"
          className="marquee__toggle"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? 'Play marquee' : 'Pause marquee'}
        >
          {paused ? 'Play' : 'Pause'}
        </button>
      )}
    </div>
  )
}
