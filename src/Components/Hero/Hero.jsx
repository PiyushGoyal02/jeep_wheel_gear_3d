import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import JeepViewer from '../3d/JeepViewer';
import HeroContent from './HeroContent';
import '../../CSS_CODE/Hero/Hero.css';

/* ── Instagram SVG (not in lucide-react v3+) ── */
const InstagramIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
    aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
  </svg>
);

/* ── Animated stat counter ── */
function StatCounter({ target, suffix = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obj = { val: 0 };
    gsap.to(obj, {
      val: target, duration: 2, delay: 1.6, ease: 'power2.out',
      onUpdate: () => { el.textContent = Math.floor(obj.val).toLocaleString() + suffix; },
    });
  }, [target, suffix]);
  return <span className="stat-number" ref={ref}>0</span>;
}

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.hero-badge',       { y: -20, opacity: 0, duration: 0.6, delay: 0.3 })
        .from('.hero-label',       { y: 20,  opacity: 0, duration: 0.6 },             '-=0.3')
        .from('.headline-line',    { y: 100, opacity: 0, duration: 0.9, stagger: 0.15, ease: 'expo.out' }, '-=0.4')
        .from('.hero-subtext',     { y: 30,  opacity: 0, duration: 0.8 },             '-=0.5')
        .from('.hero-ctas > *',    { y: 20,  opacity: 0, duration: 0.6, stagger: 0.1 }, '-=0.4')
        .from('.hud-item',         { x: 40,  opacity: 0, duration: 0.6, stagger: 0.15 }, '-=0.3')
        .from('.hero-stats .stat', { y: 20,  opacity: 0, duration: 0.5, stagger: 0.1 }, '-=0.5')
        .from('.hero-social',      { opacity: 0, duration: 0.5 },                     '-=0.3')
        .from('.scroll-hint',      { opacity: 0, duration: 0.5 },                     '-=0.3');
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="home" className="hero" ref={heroRef} aria-label="Hero — wheel.gear">

      <div className="hero-grid-bg"    aria-hidden="true" />
      <div className="hero-amber-glow" aria-hidden="true" />
      <div className="hero-noise"      aria-hidden="true" />

      <div className="hero-badge">
        <span className="badge-dot" aria-hidden="true" />
        <span className="badge-text">// TACTICAL GEAR — EST. 2023</span>
      </div>

      <div className="scroll-hint" aria-hidden="true">
        <span className="scroll-text">SCROLL TO EXPLORE</span>
        <span className="scroll-line" />
      </div>

      <HeroContent />

      <div className="hero-3d-container">
        <JeepViewer
          cameraPosition={[5, 1.8, 5]}
          cameraFov={30}
          initialPosition={[0, -1.2, 0]}
          initialRotation={[0, 0.6, 0]}
          initialScale={1.1}
          autoRotate={true}
          autoRotateSpeed={0.12}
          showShadow={true}
        />
        <div className="jeep-hud">
          <div className="hud-item hud-top-right">
            <span className="hud-label">MODEL</span>
            <span className="hud-value">WRANGLER RUBICON</span>
          </div>
          <div className="hud-item hud-mid-right">
            <span className="hud-label">STATUS</span>
            <span className="hud-value">
              <span className="status-indicator" aria-hidden="true" />
              READY
            </span>
          </div>
          <div className="hud-item hud-bottom-left">
            <span className="hud-label">WHEEL SIZE</span>
            <span className="hud-value">17&quot; — 26&quot;</span>
          </div>
        </div>
      </div>

      <div className="hero-stats">
        <div className="stat"><StatCounter target={3096} /><span className="stat-label">Followers</span></div>
        <span className="stat-divider" aria-hidden="true" />
        <div className="stat"><StatCounter target={500} suffix="+" /><span className="stat-label">Cities</span></div>
        <span className="stat-divider" aria-hidden="true" />
        <div className="stat"><StatCounter target={46} /><span className="stat-label">Products</span></div>
      </div>

      <a href="https://instagram.com/wheel.gear" target="_blank" rel="noopener noreferrer"
        className="hero-social" aria-label="Follow wheel.gear on Instagram">
        <InstagramIcon size={16} />
        <span>@wheel.gear</span>
      </a>

    </section>
  );
}
