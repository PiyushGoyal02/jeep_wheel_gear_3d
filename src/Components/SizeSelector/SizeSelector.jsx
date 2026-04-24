import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../../CSS_CODE/SizeSelector/SizeSelector.css';

import w1 from '../../project_images/wheel/Screenshot_2026-04-23_at_3.31.59_PM-removebg-preview.png';
import w2 from '../../project_images/wheel/Screenshot_2026-04-23_at_3.32.33_PM-removebg-preview.png';
import w3 from '../../project_images/wheel/Screenshot_2026-04-23_at_3.33.07_PM-removebg-preview.png';
import w4 from '../../project_images/wheel/Screenshot_2026-04-23_at_3.33.41_PM-removebg-preview.png';
import w5 from '../../project_images/wheel/Screenshot_2026-04-23_at_3.34.59_PM-removebg-preview.png';
import w6 from '../../project_images/wheel/Screenshot_2026-04-23_at_3.35.45_PM-removebg-preview.png';
import w7 from '../../project_images/wheel/Screenshot_2026-04-23_at_3.37.09_PM-removebg-preview.png';
import w8 from '../../project_images/wheel/Screenshot_2026-04-23_at_3.37.30_PM-removebg-preview.png';
import w9 from '../../project_images/wheel/Screenshot_2026-04-23_at_3.38.30_PM-removebg-preview.png';

gsap.registerPlugin(ScrollTrigger);

const WHEEL_IMAGES = [w1, w2, w3, w4, w5, w6, w7, w8, w9];

const VEHICLES = [
  'Mahindra Thar',
  'Jeep Wrangler',
  'Suzuki Jimny',
  'Land Rover Defender',
  'Toyota Fortuner',
  'Isuzu D-Max',
  'Force Gurkha',
  'Maruti Gypsy',
  'Land Cruiser',
  'Ford Endeavour',
  'Hyundai Creta 4WD',
  'KIA Sonet',
];

function getWheelImage(size) {
  const idx = Math.round(((size - 15) / (26 - 15)) * (WHEEL_IMAGES.length - 1));
  return WHEEL_IMAGES[idx];
}

export default function SizeSelector() {
  const [size, setSize] = useState(17);
  const sectionRef  = useRef(null);
  const leftRef     = useRef(null);
  const rightRef    = useRef(null);
  const imgRef      = useRef(null);
  const isFirstRender = useRef(true);

  const fillPercent  = ((size - 15) / (26 - 15)) * 100;
  // Visual wheel size: grows from 300px → 500px as size goes 15 → 26
  const wheelPx = 300 + ((size - 15) / (26 - 15)) * 200;

  // Jump animation on every size change (skip mount)
  useEffect(() => {
    if (isFirstRender.current) { isFirstRender.current = false; return; }
    if (!imgRef.current) return;

    gsap.killTweensOf(imgRef.current);
    gsap.timeline()
      .to(imgRef.current, {
        y: -36, scale: 1.1, rotation: 7,
        duration: 0.17, ease: 'power3.out',
      })
      .to(imgRef.current, {
        y: 0, scale: 1, rotation: 0,
        duration: 0.55, ease: 'elastic.out(1, 0.42)',
      });
  }, [size]);

  // Scroll-in entrance animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const trig = { trigger: sectionRef.current, start: 'top 72%' };

      gsap.from(leftRef.current.children, {
        y: 40, opacity: 0, duration: 0.75, ease: 'power3.out', stagger: 0.1,
        scrollTrigger: trig,
      });

      gsap.from(rightRef.current, {
        x: 60, opacity: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { ...trig, start: 'top 70%' },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="ss" id="customize" ref={sectionRef}>
      <div className="ss__container">

        {/* Left column */}
        <div className="ss__left" ref={leftRef}>
          <span className="ss__section-label">[ 06 / SIZE SELECTOR ]</span>

          <h2 className="ss__headline">
            ANY WHEEL.<br />
            <span className="ss__headline-accent">ANY SIZE.</span>
          </h2>

          <p className="ss__subtext">
            From compact city cars to full-size expedition rigs — we&rsquo;ve got your wheel covered.
          </p>

          {/* Size display */}
          <div className="ss__size-display">
            <span className="ss__size-number">{size}</span>
            <span className="ss__size-unit">&Prime;</span>
          </div>

          {/* Range slider */}
          <div className="ss__slider-wrap">
            <input
              type="range"
              className="ss__slider"
              min={15}
              max={26}
              step={1}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              style={{ '--fill-percent': `${fillPercent}%` }}
              aria-label="Wheel size in inches"
            />
            <div className="ss__slider-range">
              <span>15&Prime;</span>
              <span className="ss__slider-hint">WHEEL SIZE IN INCHES</span>
              <span>26&Prime;</span>
            </div>
          </div>

          {/* Compatibility marquee */}
          <div className="ss__compat">
            <span className="ss__compat-label">COMPATIBLE WITH</span>
            <div className="ss__marquee">
              <div className="ss__marquee-track">
                {[...VEHICLES, ...VEHICLES].map((v, i) => (
                  <span className="ss__marquee-item" key={i}>
                    {v}
                    <span className="ss__marquee-bullet" aria-hidden="true">&bull;</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right column — animated wheel image */}
        <div className="ss__right" ref={rightRef}>
          <div
            className="ss__wheel-frame"
            style={{ width: wheelPx, height: wheelPx }}
          >
            {/* Ambient glow disc */}
            <div className="ss__wheel-glow" />
            <img
              ref={imgRef}
              src={getWheelImage(size)}
              alt={`${size}" wheel`}
              className="ss__wheel-img"
            />
          </div>
          <p className="ss__price-hint">
            NETS FROM <span className="ss__price-value">&#8377;1,499</span>
          </p>
        </div>

      </div>
    </section>
  );
}
