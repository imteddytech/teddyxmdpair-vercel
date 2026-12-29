import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, Check, CheckCircle2, Copy, KeyRound, Link2, LoaderCircle, LockKeyhole, MessageCircle, ShieldCheck, Smartphone, Zap } from 'lucide-react'
import './style.css'

function App() {
  const [number, setNumber] = useState('')
  const [code, setCode] = useState('')
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState(false)
  const [cooldown, setCooldown] = useState(0)

  useEffect(() => {
    if (!cooldown) return
    const timer = setInterval(() => setCooldown(v => Math.max(0, v - 1)), 1000)
    return () => clearInterval(timer)
  }, [cooldown])

  const generate = async (event) => {
    event.preventDefault()
    const clean = number.replace(/\D/g, '')
    setError('')
    setCode('')
    setCopied(false)
    if (clean.length < 6 || clean.length > 20) {
      setError('Enter a valid number with country code (6–20 digits).')
      return
    }
    if (busy || cooldown > 0) return
    setBusy(true)
    setStatus('Contacting the pairing service…')
    try {
      const response = await fetch('/api/pair', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ number: clean })
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok || !data.code) throw new Error(data.error || 'Unable to generate a pairing code. Please try again.')
      setCode(String(data.code))
      setStatus('Your pairing code is ready.')
      setCooldown(12)
    } catch (err) {
      setStatus('')
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setError('Copy is unavailable in this browser. Please select and copy the code manually.')
    }
  }

  return (
    <main className="page">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <nav className="nav wrap">
        <a className="brand" href="#" aria-label="TEDDY-XMD-ULTRA home">
          <span className="brand-mark"><Link2 size={20}/></span>
          <span>TEDDY<span className="green">-XMD</span><b>-ULTRA</b></span>
        </a>
        <span className="secure"><span className="pulse"/> PAIRING PORTAL</span>
      </nav>

      <section className="hero wrap">
        <div className="eyebrow"><Zap size={14}/> FAST · SIMPLE · SECURE</div>
        <h1>Connect your<br/><span>WhatsApp device.</span></h1>
        <p className="intro">Generate your TEDDY-XMD-ULTRA pairing code in seconds. No QR scanner needed.</p>

        <div className="panel">
          <div className="panel-head">
            <div className="panel-icon"><Smartphone size={21}/></div>
            <div><h2>Device pairing</h2><p>Enter the WhatsApp number you want to link.</p></div>
          </div>

          <form onSubmit={generate}>
            <label htmlFor="phone">WHATSAPP PHONE NUMBER</label>
            <div className="input-wrap">
              <span className="plus">+</span>
              <input id="phone" inputMode="numeric" autoComplete="tel" placeholder="254712345678" value={number} onChange={e => setNumber(e.target.value)} maxLength={24} />
              <span className="country-hint">COUNTRY CODE</span>
            </div>
            <p className="hint">Include your country code. Example: <b>254712345678</b></p>
            <button className="generate" type="submit" disabled={busy || cooldown > 0}>
              {busy ? <><LoaderCircle className="spin" size={18}/> GENERATING CODE…</> : cooldown > 0 ? <>TRY AGAIN IN {cooldown}s</> : <><KeyRound size={18}/> GENERATE PAIRING CODE <ArrowUpRight size={17}/></>}
            </button>
          </form>

          {error && <div className="alert error"><span>!</span>{error}</div>}
          {status && !error && !code && <div className="alert waiting"><LoaderCircle className="spin" size={16}/>{status}</div>}

          {code && <div className="result">
            <div className="result-top"><span><CheckCircle2 size={16}/> PAIRING CODE GENERATED</span><span className="live-dot"/></div>
            <div className="code">{code}</div>
            <button className="copy" onClick={copyCode} type="button">{copied ? <Check size={17}/> : <Copy size={17}/>} {copied ? 'COPIED' : 'COPY CODE'}</button>
            <p className="expiry">Use this code promptly. WhatsApp pairing codes expire after a short time.</p>
          </div>}
          <div className="privacy"><LockKeyhole size={14}/> Your number is sent to the pairing service only to request a code.</div>
        </div>

        <div className="steps">
          <div className="steps-title">HOW TO LINK YOUR DEVICE</div>
          <div className="step-grid">
            <div className="step"><span>01</span><div><b>Open WhatsApp</b><p>On the phone you want to connect.</p></div></div>
            <div className="step"><span>02</span><div><b>Linked Devices</b><p>Open Menu or Settings, then Linked Devices.</p></div></div>
            <div className="step"><span>03</span><div><b>Link with number</b><p>Choose “Link with phone number instead”.</p></div></div>
            <div className="step"><span>04</span><div><b>Enter your code</b><p>Type the code displayed above.</p></div></div>
          </div>
        </div>
      </section>

      <footer className="footer wrap"><span>© {new Date().getFullYear()} TEDDY-XMD-ULTRA</span><span><ShieldCheck size={14}/> UNOFFICIAL DEVICE PAIRING PORTAL</span></footer>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
