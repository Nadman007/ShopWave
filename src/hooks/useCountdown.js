import { useState, useEffect } from 'react'

/**
 * Returns a live HH:MM:SS countdown.
 * @param {number} targetHours - resets every N hours
 */
export function useCountdown(targetHours = 4) {
  const [time, setTime] = useState({ h: '04', m: '00', s: '00' })

  useEffect(() => {
    const tick = () => {
      const now = new Date()
      const h = (targetHours - (now.getHours() % (targetHours + 1)) + targetHours + 1) % (targetHours + 1)
      const m = 59 - now.getMinutes()
      const s = 59 - now.getSeconds()
      setTime({
        h: String(h).padStart(2, '0'),
        m: String(m).padStart(2, '0'),
        s: String(s).padStart(2, '0'),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [targetHours])

  return time
}
