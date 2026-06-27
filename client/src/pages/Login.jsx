import { useEffect, useState } from 'react'

const messages = [
  'Parsing your transactions…',
  'Auto-categorising…',
  'Building your dashboard…',
  'Almost there…',
]

/**
 * FinFlow full-screen coin-conveyor loader.
 * Matches the Borderless / Cryptopoint dark-green aesthetic.
 *
 * Usage:
 *   <Loader />                        — stays forever (manual hide)
 *   <Loader duration={2500} onDone={fn} />  — auto-hides after 2.5s
 */
export default function Loader({ duration = 2400, onDone }) {
  const [msgIdx, setMsgIdx] = useState(0)
  const [hiding, setHiding] = useState(false)

  useEffect(() => {
    // Cycle status messages
    const iv = setInterval(() => {
      setMsgIdx(i => (i + 1 < messages.length ? i + 1 : i))
    }, duration / messages.length)

    // Trigger fade-out then call onDone
    const t = setTimeout(() => {
      setHiding(true)
      setTimeout(() => onDone?.(), 500)
    }, duration)

    return () => { clearInterval(iv); clearTimeout(t) }
  }, [duration, onDone])

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: '#060606',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        transition: 'opacity 0.5s ease',
        opacity: hiding ? 0 : 1,
        pointerEvents: hiding ? 'none' : 'all',
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* Ghost background word */}
      <span style={{
        position: 'absolute', bottom: 60, left: '50%',
        transform: 'translateX(-50%)',
        fontFamily: "'Syne', sans-serif",
        fontSize: 64, fontWeight: 800,
        color: 'rgba(255,255,255,0.025)',
        letterSpacing: -3, whiteSpace: 'nowrap',
        userSelect: 'none', pointerEvents: 'none',
      }}>
        Calculator
      </span>

      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 12,
          background: '#22c55e',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: "'Syne', sans-serif",
          fontSize: 20, fontWeight: 800, color: '#060606',
        }}>F</div>
        <span style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: 26, fontWeight: 800, color: '#fff', letterSpacing: -1,
        }}>
          Fin<span style={{ color: '#22c55e' }}>Flow</span>.
        </span>
      </div>

      <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', letterSpacing: '.5px', marginBottom: 28 }}>
        Calculating your finances
      </p>

      {/* Coin conveyor */}
      <div style={{ width: '100%', maxWidth: 340, overflow: 'hidden', position: 'relative' }}>
        {/* Top rail */}
        <div style={{ height: 2, background: 'rgba(255,255,255,0.06)', position: 'relative', overflow: 'hidden' }}>
          <div style={{
            position: 'absolute', top: 0, left: '-40%', width: '30%', height: '100%',
            background: 'linear-gradient(90deg, transparent, #22c55e, transparent)',
            animation: 'railshine 1.6s linear infinite',
          }} />
        </div>

        {/* Coin belt */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 0,
          padding: '10px 0',
          animation: 'beltmove 2.6s linear infinite',
          width: 'max-content',
        }}>
          {['₿','₹','$','€','₿','₹','$','€','₿','₹','$','€','₿','₹','$','€'].map((sym, i) => (
            <div key={i} style={{
              width: i % 3 === 2 ? 34 : i % 4 === 3 ? 40 : 44,
              height: i % 3 === 2 ? 34 : i % 4 === 3 ? 40 : 44,
              borderRadius: '50%',
              border: `1.5px solid ${i % 2 === 0 ? '#22c55e' : '#16a34a'}`,
              background: `radial-gradient(circle at 35% 35%, rgba(109,255,109,${i % 2 === 0 ? '.18' : '.12'}), rgba(6,6,6,.95))`,
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: "'Syne', sans-serif",
              fontSize: i % 3 === 2 ? 12 : 15, fontWeight: 800,
              color: i % 2 === 0 ? '#4ade80' : '#86efac',
              flexShrink: 0, margin: '0 10px',
              animation: `coinbob ${0.9 + (i % 3) * 0.15}s ease-in-out ${i * 0.08}s infinite alternate`,
            }}>
              {sym}
            </div>
          ))}
        </div>

        {/* Bottom rail */}
        <div style={{ height: 2, background: 'rgba(255,255,255,0.06)', position: 'relative', overflow: 'hidden' }}>
          <div style={{
            position: 'absolute', top: 0, left: '-40%', width: '30%', height: '100%',
            background: 'linear-gradient(90deg, transparent, #22c55e, transparent)',
            animation: 'railshine 1.6s linear infinite',
          }} />
        </div>
      </div>

      {/* Progress bar */}
      <div style={{
        width: 220, height: 2,
        background: 'rgba(255,255,255,0.08)',
        borderRadius: 1, marginTop: 24, overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          background: 'linear-gradient(90deg, #16a34a, #4ade80)',
          borderRadius: 1,
          animation: `ldprog ${duration}ms ease-in-out forwards`,
        }} />
      </div>

      {/* Status message */}
      <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', marginTop: 12, letterSpacing: '.4px' }}>
        {messages[msgIdx]}
      </p>

      {/* Dots */}
      <div style={{ display: 'flex', gap: 5, marginTop: 14 }}>
        {[0, 1, 2].map(i => (
          <div key={i} style={{
            width: 6, height: 6, borderRadius: '50%',
            background: ['#4ade80', '#22c55e', '#16a34a'][i],
            animation: `dotpulse 1.3s ease-in-out ${i * 0.22}s infinite`,
          }} />
        ))}
      </div>

      {/* Keyframes injected via <style> */}
      <style>{`
        @keyframes beltmove  { from { transform: translateX(0) } to { transform: translateX(-50%) } }
        @keyframes coinbob   { from { transform: translateY(2px) } to { transform: translateY(-8px) } }
        @keyframes railshine { to { left: 120% } }
        @keyframes ldprog    { from { width: 0 } to { width: 100% } }
        @keyframes dotpulse  { 0%,100% { opacity:.2; transform:scale(.75) } 50% { opacity:1; transform:scale(1) } }
      `}</style>
    </div>
  )
}