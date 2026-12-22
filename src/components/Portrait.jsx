import { useEffect, useRef, useState } from 'react'
import { PROFILE } from '../data/portfolio'

const LENS_RATIO = 0.13

export default function Portrait() {
  const stageRef = useRef(null)
  const [showOriginal, setShowOriginal] = useState(false)
  const [first, middle, last] = PROFILE.name.split(' ')

  useEffect(() => {
    const stage = stageRef.current
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined

    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    const now = { x: 0, y: 0, lens: 0 }
    const goal = { x: 0, y: 0, lens: 0 }
    let frame = 0

    const tick = () => {
      frame = 0
      let moving = false
      for (const key of Object.keys(now)) {
        const gap = goal[key] - now[key]
        now[key] += still.matches || Math.abs(gap) < 0.3 ? gap : gap * 0.16
        if (now[key] !== goal[key]) moving = true
        stage.style.setProperty(`--${key}`, `${now[key].toFixed(1)}px`)
      }
      if (moving) frame = requestAnimationFrame(tick)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }
    const onMove = (event) => {
      const box = stage.getBoundingClientRect()
      goal.x = event.clientX - box.left
      goal.y = event.clientY - box.top
      if (now.lens === 0) {
        now.x = goal.x
        now.y = goal.y
      }
      goal.lens = box.width * LENS_RATIO
      schedule()
    }
    const onLeave = () => {
      goal.lens = 0
      schedule()
    }

    stage.addEventListener('pointermove', onMove)
    stage.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      stage.removeEventListener('pointermove', onMove)
      stage.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div ref={stageRef} className="stage" data-original={showOriginal}>
      <h1>
        <span className="sr-only">{PROFILE.name}</span>
        <span aria-hidden="true">
          <span className="stage-name name-first">{first}</span>
          <span className="stage-name name-middle">{middle}</span>
          <span className="stage-name name-last">{last}</span>
        </span>
      </h1>
      <img
        src={PROFILE.cutoutUrl}
        alt={`Portrait of ${PROFILE.name} in a dark batik shirt`}
        width="1152"
        height="648"
        fetchPriority="high"
        className="stage-photo z-1"
      />
      <div className="stage-photo stage-front" aria-hidden="true">
        <span className="stage-name name-last">{last}</span>
      </div>
      <img
        src={PROFILE.photoUrl}
        alt=""
        width="1152"
        height="648"
        className="stage-photo stage-original"
      />
      <button
        type="button"
        aria-pressed={showOriginal}
        onClick={() => setShowOriginal((shown) => !shown)}
        className="absolute z-4 right-0 bottom-0 min-h-[44px] px-4 bg-night text-canvas text-sm font-semibold hover:text-sun"
      >
        {showOriginal ? 'Remove background' : 'Show original photo'}
      </button>
    </div>
  )
}
