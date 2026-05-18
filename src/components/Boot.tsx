import { useEffect, useState } from 'react'
import { MacBox } from './Icons'

type BootProps = { onDone: () => void }

const messages = [
  'Initializing Samuel.OS …',
  'Checking volumes …',
  'Loading extensions …',
  'Welcome.',
]

export default function Boot({ onDone }: BootProps) {
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (step >= messages.length - 1) {
      const t = setTimeout(onDone, 700)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setStep((s) => s + 1), 600)
    return () => clearTimeout(t)
  }, [step, onDone])

  return (
    <div className="boot">
      <div className="boot-box">
        <div className="boot-mac">
          <MacBox size={64} />
        </div>
        <div style={{ fontFamily: 'var(--font-chicago)', fontSize: 12 }}>
          Welcome to Samuel.OS
        </div>
        <div className="boot-line">{messages[step]}</div>
        <div className="boot-prog">
          <div className="boot-prog-fill" />
        </div>
      </div>
    </div>
  )
}
