import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, ExternalLink, KeyRound, QrCode, ShieldCheck, Smartphone } from 'lucide-react'
import './style.css'

const SERVICE = 'https://pair-teddyxmd-504253b8bbeb.herokuapp.com'

function App() {
  const [mode, setMode] = useState('pair')
  const target = `${SERVICE}/${mode}`

  return (
    <main className="page">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <nav className="nav wrap">
        <a className="brand" href="#" aria-label="TEDDY-XMD-ULTRA home">
          <span className="brand-mark"><Smartphone size={20}/></span>
          <span>TEDDY<span className="green">-XMD</span><b>-ULTRA</b></span>
        </a>
        <span className="secure"><span className="pulse"/> OFFICIAL PAIRING PORTAL</span>
      </nav>

      <section className="hero wrap">
        <div className="eyebrow"> <span className="spark">✦</span> CONNECT YOUR WHATSAPP DEVICE</div>
        <h1>Link your device.<br/><span>Your way.</span></h1>
        <p className="intro">Choose your preferred connection method to link WhatsApp with TEDDY-XMD-ULTRA.</p>

        <div className="panel">
          <div className="panel-head">
            <div className="panel-icon"><ShieldCheck size={21}/></div>
            <div><h2>Choose connection method</h2><p>Both options use the TEDDY-XMD-ULTRA pairing service.</p></div>
          </div>
          <div className="tabs" role="tablist" aria-label="Connection method">
            <button type="button" role="tab" aria-selected={mode === 'pair'} className={mode === 'pair' ? 'tab active' : 'tab'} onClick={() => setMode('pair')}>
              <KeyRound size={17}/> PAIR CODE
            </button>
            <button type="button" role="tab" aria-selected={mode === 'qr'} className={mode === 'qr' ? 'tab active' : 'tab'} onClick={() => setMode('qr')}>
              <QrCode size={18}/> QR CODE
            </button>
          </div>
          <div className="mode-info">
            {mode === 'pair' ? <>
              <div className="mode-icon"><KeyRound size={22}/></div>
              <div><h3>Pair with phone number</h3><p>Enter your WhatsApp number with country code on the pairing page, then enter the code in WhatsApp.</p></div>
            </> : <>
              <div className="mode-icon"><QrCode size={22}/></div>
              <div><h3>Pair using QR code</h3><p>Open the QR page and scan the displayed code using Linked Devices in WhatsApp.</p></div>
            </>}
          </div>
          <a className="launch" href={target} target="_blank" rel="noreferrer">
            {mode === 'pair' ? <KeyRound size={18}/> : <QrCode size={18}/>}
            OPEN {mode === 'pair' ? 'PAIR CODE' : 'QR CODE'} PAGE
            <ArrowUpRight size={17}/>
          </a>
          <div className="embed-wrap">
            <div className="embed-head">
              <span>{mode === 'pair' ? 'PAIR CODE LOGIN' : 'QR CODE LOGIN'}</span>
              <a href={target} target="_blank" rel="noreferrer"><ExternalLink size={13}/> OPEN IN NEW TAB</a>
            </div>
            <iframe key={mode} title={mode === 'pair' ? 'WhatsApp pair code page' : 'WhatsApp QR code page'} src={target} loading="lazy" allow="clipboard-read; clipboard-write" referrerPolicy="no-referrer" />
          </div>
          <div className="privacy"><ShieldCheck size={14}/> Pairing is handled by the TEDDY-XMD-ULTRA service.</div>
        </div>

        <div className="steps">
          <div className="steps-title">HOW TO LINK YOUR DEVICE</div>
          <div className="step-grid">
            <div className="step"><span>01</span><div><b>Open WhatsApp</b><p>On the phone you want to connect.</p></div></div>
            <div className="step"><span>02</span><div><b>Go to Linked Devices</b><p>Open Menu or Settings, then Linked Devices.</p></div></div>
            <div className="step"><span>03</span><div><b>Choose your method</b><p>Use phone number pairing or scan a QR code.</p></div></div>
            <div className="step"><span>04</span><div><b>Complete linking</b><p>Follow the instructions shown by WhatsApp.</p></div></div>
          </div>
        </div>
      </section>
      <footer className="footer wrap"><span>© {new Date().getFullYear()} TEDDY-XMD-ULTRA</span><span><ShieldCheck size={14}/> POWERED BY TEDDY TECH</span></footer>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
