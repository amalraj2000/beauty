import { useEffect, useState } from 'react'
import { HOURS } from '../data/siteData'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function istNow() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(new Date())
  const get = (t) => parts.find((p) => p.type === t).value
  return { day: DAYS.indexOf(get('weekday')), mins: Number(get('hour')) * 60 + Number(get('minute')) }
}

/** { open: true } or { open: false, nextDay, today, tomorrow } — in India time. */
export function getStatus() {
  const { day, mins } = istNow()
  const o = HOURS.open[0] * 60 + HOURS.open[1]
  const c = HOURS.close[0] * 60 + HOURS.close[1]
  if (HOURS.days.includes(day) && mins >= o && mins < c) return { open: true }
  for (let k = 0; k < 8; k++) {
    const d = (day + k) % 7
    if (!HOURS.days.includes(d)) continue
    if (k === 0 && mins >= o) continue // today's opening time has already passed
    return { open: false, nextDay: d, today: k === 0, tomorrow: k === 1 }
  }
  return { open: false, nextDay: HOURS.days[0] }
}

export function useOpenNow() {
  const [status, setStatus] = useState(getStatus)
  useEffect(() => {
    const id = setInterval(() => setStatus(getStatus()), 30000)
    return () => clearInterval(id)
  }, [])
  return status
}
