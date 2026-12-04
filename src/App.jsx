import React, { useEffect, useRef, useState } from "react";
import { Gift, Heart, MailOpen, X, ArrowLeft, Sparkles, Music2 } from "lucide-react";

const HERO_IMAGE = "https://res.cloudinary.com/uf1peiew/image/upload/v1796349505/Monochrome_Modern_Minimalist_Fashion_Photo_Collage_Instagram_Post_1.png";
const GIFTS = [
  "https://res.cloudinary.com/uf1peiew/image/upload/v1796350664/images_1.jpg",
  "https://res.cloudinary.com/uf1peiew/image/upload/v1796350664/7042469811_5.avif",
  "https://res.cloudinary.com/uf1peiew/image/upload/v1796350665/light-blue-color-wallet-0114468500000.jpg"
];

function useBirthdayTune(active) {
  const audioRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!active) {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (audioRef.current) {
        try { audioRef.current.ctx.close(); } catch {}
        audioRef.current = null;
      }
      return;
    }

    // A light, browser-generated birthday melody. Audio starts only after the
    // user's envelope click, respecting mobile browser autoplay restrictions.
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    audioRef.current = { ctx };
    const notes = [
      [392, .28], [392, .28], [440, .55], [392, .55], [523.25, .55], [493.88, 1.0],
      [392, .28], [392, .28], [440, .55], [392, .55], [587.33, .55], [523.25, 1.0],
      [392, .28], [392, .28], [783.99, .55], [659.25, .55], [523.25, .55], [493.88, .55], [440, 1.0],
      [698.46, .28], [698.46, .28], [659.25, .55], [523.25, .55], [587.33, .55], [523.25, 1.0]
    ];
    let cancelled = false;
    const playSequence = async () => {
      if (cancelled) return;
      if (ctx.state === "suspended") await ctx.resume();
      let cursor = ctx.currentTime + .08;
      notes.forEach(([frequency, duration]) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = frequency;
        gain.gain.setValueAtTime(0.0001, cursor);
        gain.gain.exponentialRampToValueAtTime(0.075, cursor + .025);
        gain.gain.exponentialRampToValueAtTime(0.0001, cursor + duration * .88);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(cursor);
        osc.stop(cursor + duration);
        cursor += duration + .06;
      });
      timerRef.current = setTimeout(playSequence, (cursor - ctx.currentTime) * 1000 + 250);
    };
    playSequence();

    return () => {
      cancelled = true;
      if (timerRef.current) clearTimeout(timerRef.current);
      ctx.close().catch(() => {});
      audioRef.current = null;
    };
  }, [active]);
}

export default function App() {
  const [page, setPage] = useState("letter");
  const [musicOn, setMusicOn] = useState(true);
  useBirthdayTune(page === "card" && musicOn);

  const openLetter = () => {
    setMusicOn(true);
    setPage("card");
  };
  const closeCard = () => {
    setMusicOn(false);
    setPage("letter");
  };

  return (
    <main className="app-shell">
      {page === "letter" && (
        <section className="letter-screen">
          <div className="tiny-stars" aria-hidden="true">✦　·　✧　·　✦</div>
          <p className="eyebrow">A LITTLE SOMETHING FOR YOU</p>
          <h1>You've got a<br/><em>special letter</em></h1>
          <p className="intro">Someone wishes to make your day a little more beautiful.</p>
          <button className="envelope-button" onClick={openLetter} aria-label="Open your birthday letter">
            <div className="envelope">
              <div className="envelope-flap" />
              <div className="envelope-paper"><Heart size={27} fill="currentColor" /></div>
              <div className="envelope-front" />
              <div className="wax-seal"><Heart size={20} fill="currentColor" /></div>
            </div>
            <span className="open-hint"><MailOpen size={16}/> Click to open your letter</span>
          </button>
          <span className="bottom-note">MADE WITH LOVE <Heart size={12} fill="currentColor"/></span>
        </section>
      )}

      {page === "card" && (
        <section className="card-screen">
          <button className="icon-button card-close" onClick={closeCard} aria-label="Close birthday card"><X/></button>
          <div className="birthday-card">
            <div className="card-topline"><span> A DAY TO CELEBRATE </span><span>✦</span></div>
            <div className="card-layout">
              <div className="photo-frame">
                <img src={HERO_IMAGE} alt="Birthday collage" />
                <span className="photo-caption">A beautiful soul deserves a beautiful day</span>
              </div>
              <div className="wish-copy">
                <span className="script-label">For someone special</span>
                <h2>Happy<br/><em>Birthday!</em></h2>
                <div className="ornament"><span/> <Heart size={16} fill="currentColor"/> <span/></div>
                <p>May your day be filled with the same beauty, warmth, and happiness that you bring into the lives of everyone around you.</p>
                <p>May this new chapter bring you endless smiles, lovely surprises, beautiful memories, and dreams that turn into reality.</p>
                <p className="closing">Keep shining, keep smiling, and never stop being wonderfully you.</p>
                <div className="signature">With lots of love <Heart size={15} fill="currentColor"/></div>
              </div>
            </div>
            <div className="card-bottom">
              <span>WISHING YOU THE LOVELIEST YEAR AHEAD</span>
              <span>♡</span>
            </div>
          </div>
          <div className="card-actions">
            <button className="gift-button" onClick={() => setPage("gifts")}><Gift size={18}/> Open your gift surprise <Sparkles size={16}/></button>
            <button className="music-toggle" onClick={() => setMusicOn(v => !v)}><Music2 size={16}/>{musicOn ? "Music on" : "Play birthday music"}</button>
          </div>
        </section>
      )}

      {page === "gifts" && (
        <section className="gift-screen">
          <header className="gift-header">
            <button className="back-button" onClick={() => setPage("card")}><ArrowLeft size={18}/> Back to birthday card</button>
            <button className="icon-button" onClick={() => setPage("card")} aria-label="Close gifts"><X/></button>
          </header>
          <div className="gift-heading">
            <span className="script-label">A little surprise</span>
            <h2>Just for <em>you</em></h2>
            <p>Three little gifts, chosen to bring a smile to your face.</p>
            <div className="ornament"><span/> <Heart size={16} fill="currentColor"/> <span/></div>
          </div>
          <div className="gift-gallery">
            {GIFTS.map((src, index) => (
              <article className={`gift-item gift-item-${index + 1}`} key={src}>
                <div className="gift-image-wrap"><img src={src} alt={`Surprise gift ${index + 1}`} loading="lazy"/></div>
                <p> A little something for you <span>♡</span></p>
              </article>
            ))}
          </div>
          <p className="gift-footer">Hope these little surprises make your day extra special. <Heart size={14} fill="currentColor"/></p>
        </section>
      )}
    </main>
  );
}