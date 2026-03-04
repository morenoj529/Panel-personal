import { useState, useEffect } from 'react'
import { formatTime, formatFullDate } from '../../utils/dates'
import { useAppContext } from '../../store/AppContext'

export function ClockWidget() {
  const { state } = useAppContext()
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const hour = time.getHours()
  const greeting =
    hour < 12 ? 'Buenos días' : hour < 18 ? 'Buenas tardes' : 'Buenas noches'
  const emoji = hour < 12 ? '☀️' : hour < 18 ? '🌤️' : '🌙'

  return (
    <div className="bg-gradient-to-br from-brand-600 to-brand-800 text-white rounded-2xl p-6 shadow-lg">
      <p className="text-sm font-medium opacity-80">
        {emoji} {greeting}, <span className="font-bold">{state.userName}</span>
      </p>
      <p className="text-4xl font-bold tracking-tight mt-1">{formatTime(time)}</p>
      <p className="text-sm opacity-70 mt-1 capitalize">{formatFullDate(time)}</p>
    </div>
  )
}
