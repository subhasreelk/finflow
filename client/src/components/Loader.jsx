import { useEffect, useState } from 'react'

const MESSAGES = [
  'Parsing your transactions…',
  'Auto-categorising…',
  'Building your dashboard…',
  'Almost there…',
]

const COINS = [
  '₿', '₹', '$', '€',
  '₿', '₹', '$', '€',
  '₿', '₹', '$', '€',
  '₿', '₹', '$', '€',
]

export default function Loader({ duration = 2400, onDone }) {
  const [msgIdx, setMsgIdx] = useState(0)
  const [hiding, setHiding] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIdx(i => (i + 1 < MESSAGES.length ? i + 1 : i))
    }, duration / MESSAGES.length)

    const hideTimer = setTimeout(() => {
      setHiding(true)
      setTimeout(() => onDone?.(), 500)
    }, duration)

    return () => {
      clearInterval(interval)
      clearTimeout(hideTimer)
    }
  }, [duration, onDone])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        @keyframes beltmove {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes coinbob {
          from { transform: translateY(3px); }
          to   { transform: translateY(-10px); }
        }
        @keyframes railshine {
          from { left: -40%; }
          to   { left: 120%; }
        }
        @keyframes ldprog {
          from { width: 0%; }
          to   { width: 100%; }
        }
        @keyframes dotpulse {
          0%, 100% { opacity: 0.2; transform: scale(0.75); }
          50%      { opacity: 1;   transform: scale(1); }
        }

        .ff-coin    { width:52px; height:52px; font-size:18px; margin:0 12px; }
        .ff-coin.sm { width:40px; height:40px; font-size:14px; margin:0 10px; }
        .ff-coin.xs { width:46px; height:46px; font-size:16px; margin:0 11px; }

        @media (max-width: 480px) {
          .ff-coin      { width:38px; height:38px; font-size:14px; margin:0 8px; }
          .ff-coin.sm   { width:28px; height:28px; font-size:11px; margin:0 7px; }
          .ff-coin.xs   { width:34px; height:34px; font-size:12px; margin:0 7px; }
          .ff-ghost     { font-size:52px !important; }
          .ff-conveyor  { max-width:300px !important; }
          .ff-progress  { width:170px !important; }
        }

        @media (min-width: 768px) {
          .ff-coin      { width:68px; height:68px; font-size:24px; margin:0 16px; }
          .ff-coin.sm   { width:52px; height:52px; font-size:18px; margin:0 13px; }
          .ff-coin.xs   { width:60px; height:60px; font-size:21px; margin:0 14px; }
          .ff-ghost     { font-size:160px !important; letter-spacing:-7px !important; }
          .ff-logo-mark { width:56px !important; height:56px !important; font-size:26px !important; border-radius:16px !important; }
          .ff-logo-text { font-size:34px !important; }
          .ff-tagline   { font-size:14px !important; }
          .ff-conveyor  { max-width:700px !important; }
          .ff-progress  { width:360px !important; }
          .ff-msg       { font-size:14px !important; }
          .ff-dot       { width:9px !important; height:9px !important; }
        }

        @media (min-width: 1200px) {
          .ff-coin      { width:80px; height:80px; font-size:28px; margin:0 20px; }
          .ff-coin.sm   { width:60px; height:60px; font-size:21px; margin:0 16px; }
          .ff-coin.xs   { width:70px; height:70px; font-size:24px; margin:0 18px; }
          .ff-ghost     { font-size:200px !important; }
          .ff-conveyor  { max-width:1000px !important; }
          .ff-progress  { width:440px !important; }
          .ff-logo-mark { width:64px !important; height:64px !important; font-size:30px !important; }
          .ff-logo-text { font-size:38px !important; }
        }
      `}</style>

      <div
        style={{
          position:       'fixed',
          inset:          0,
          zIndex:         9999,
          background:     '#060606',
          display:        'flex',
          flexDirection:  'column',
          alignItems:     'center',
          justifyContent: 'center',
          fontFamily:     "'DM Sans', sans-serif",
          overflow:       'hidden',
          opacity:        hiding ? 0 : 1,
          transition:     'opacity 0.5s ease',
          pointerEvents:  hiding ? 'none' : 'all',
        }}
      >

        {/* Ghost bottom word */}
        <span
          aria-hidden="true"
          className="ff-ghost"
          style={{
            position:      'absolute',
            bottom:        '6%',
            left:          '50%',
            transform:     'translateX(-50%)',
            fontFamily:    "'Syne', sans-serif",
            fontSize:      96,
            fontWeight:    800,
            color:         'rgba(255,255,255,0.03)',
            letterSpacing: -4,
            whiteSpace:    'nowrap',
            userSelect:    'none',
            pointerEvents: 'none',
            lineHeight:    1,
          }}
        >
          Calculator
        </span>

        {/* Ghost top-right accent */}
        <span
          aria-hidden="true"
          style={{
            position:      'absolute',
            top:           '6%',
            right:         '5%',
            fontFamily:    "'Syne', sans-serif",
            fontSize:      28,
            fontWeight:    800,
            color:         'rgba(34,197,94,0.06)',
            letterSpacing: -1,
            userSelect:    'none',
            pointerEvents: 'none',
          }}
        >
          FinFlow.
        </span>

        {/* Logo */}
        <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:20, position:'relative', zIndex:1 }}>
          <div
            className="ff-logo-mark"
            style={{
              width:44, height:44, borderRadius:12,
              background:'#22c55e',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontFamily:"'Syne', sans-serif",
              fontSize:20, fontWeight:800, color:'#060606', flexShrink:0,
            }}
          >F</div>
          <span
            className="ff-logo-text"
            style={{
              fontFamily:"'Syne', sans-serif",
              fontSize:26, fontWeight:800, color:'#fff', letterSpacing:-1,
            }}
          >
            Fin<span style={{ color:'#22c55e' }}>Flow</span>.
          </span>
        </div>

        {/* Tagline */}
        <p
          className="ff-tagline"
          style={{
            fontFamily:    "'DM Sans', sans-serif",
            fontSize:      12,
            color:         'rgba(255,255,255,0.35)',
            letterSpacing: '0.6px',
            textTransform: 'uppercase',
            marginBottom:  24,
            position:      'relative',
            zIndex:         1,
          }}
        >
          Calculating your finances
        </p>

        {/* Conveyor */}
        <div
          className="ff-conveyor"
          style={{ width:'90%', maxWidth:520, overflow:'hidden', position:'relative', zIndex:1 }}
        >
          {/* Top rail */}
          <div style={{ height:2, background:'rgba(255,255,255,0.07)', position:'relative', overflow:'hidden' }}>
            <div style={{
              position:'absolute', top:0, left:'-40%', width:'30%', height:'100%',
              background:'linear-gradient(90deg, transparent, #22c55e, transparent)',
              animation:'railshine 1.6s linear infinite',
            }} />
          </div>

          {/* Belt */}
          <div style={{
            display:'flex', alignItems:'center',
            padding:'14px 0', width:'max-content',
            animation:'beltmove 2.8s linear infinite',
          }}>
            {COINS.map((sym, i) => {
              const cls         = i % 3 === 2 ? 'sm' : i % 4 === 3 ? 'xs' : ''
              const borderColor = i % 2 === 0 ? '#22c55e' : '#16a34a'
              const glowAlpha   = i % 2 === 0 ? '0.18' : '0.12'
              const textColor   = i % 2 === 0 ? '#4ade80' : '#86efac'
              const delay       = `${i * 0.08}s`
              const dur         = `${0.9 + (i % 3) * 0.15}s`
              return (
                <div
                  key={i}
                  className={`ff-coin ${cls}`}
                  style={{
                    borderRadius:   '50%',
                    border:         `1.5px solid ${borderColor}`,
                    background:     `radial-gradient(circle at 35% 35%, rgba(109,255,109,${glowAlpha}), rgba(6,6,6,0.95))`,
                    display:        'inline-flex',
                    alignItems:     'center',
                    justifyContent: 'center',
                    fontFamily:     "'Syne', sans-serif",
                    fontWeight:     800,
                    color:          textColor,
                    flexShrink:     0,
                    animation:      `coinbob ${dur} ease-in-out ${delay} infinite alternate`,
                  }}
                >{sym}</div>
              )
            })}
          </div>

          {/* Bottom rail */}
          <div style={{ height:2, background:'rgba(255,255,255,0.07)', position:'relative', overflow:'hidden' }}>
            <div style={{
              position:'absolute', top:0, left:'-40%', width:'30%', height:'100%',
              background:'linear-gradient(90deg, transparent, #22c55e, transparent)',
              animation:'railshine 1.6s linear infinite',
            }} />
          </div>
        </div>

        {/* Progress bar */}
        <div
          className="ff-progress"
          style={{
            width:260, height:2,
            background:'rgba(255,255,255,0.08)',
            borderRadius:1, marginTop:26,
            overflow:'hidden', position:'relative', zIndex:1,
          }}
        >
          <div style={{
            height:'100%',
            background:'linear-gradient(90deg, #16a34a, #4ade80)',
            borderRadius:1,
            animation:`ldprog ${duration}ms ease-in-out forwards`,
          }} />
        </div>

        {/* Status */}
        <p
          className="ff-msg"
          style={{
            fontFamily:    "'DM Sans', sans-serif",
            fontSize:      11,
            color:         'rgba(255,255,255,0.3)',
            marginTop:     12,
            letterSpacing: '0.4px',
            minHeight:     18,
            position:      'relative',
            zIndex:         1,
          }}
        >
          {MESSAGES[msgIdx]}
        </p>

        {/* Dots */}
        <div style={{ display:'flex', gap:6, marginTop:16, position:'relative', zIndex:1 }}>
          {[['#4ade80','0s'],['#22c55e','0.22s'],['#16a34a','0.44s']].map(([color, delay], i) => (
            <div
              key={i}
              className="ff-dot"
              style={{
                width:6, height:6, borderRadius:'50%', background:color,
                animation:`dotpulse 1.3s ease-in-out ${delay} infinite`,
              }}
            />
          ))}
        </div>

      </div>
    </>
  )
}