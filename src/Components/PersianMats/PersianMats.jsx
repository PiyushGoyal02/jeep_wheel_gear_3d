import { useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import JeepViewer from '../3d/JeepViewer';
import '../../CSS_CODE/PersianMats/PersianMats.css';

gsap.registerPlugin(ScrollTrigger);

const SWATCHES = [
  { id: 'red',   label: 'Persian Red',    hex: '#8B1A1A' },
  { id: 'black', label: 'Classic Black',  hex: '#1A1A1A' },
  { id: 'beige', label: 'Desert Beige',   hex: '#C4A882' },
];

const FEATURES = [
  'Anti-slip rubber base',
  '100% Waterproof',
  'Machine Washable',
  'Custom Fit (3 sizes)',
];

const PersianMats = () => {
  const [activeColor, setActiveColor] = useState('red');
  const sectionRef = useRef(null);
  const leftRef   = useRef(null);
  const rightRef  = useRef(null);

  const activeLabel = SWATCHES.find(s => s.id === activeColor)?.label;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(leftRef.current, {
        x: -60,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      });

      gsap.from(rightRef.current, {
        x: 60,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="persian-mats" className="persian-mats" ref={sectionRef}>
      <div className="persian-mats__container">

        {/* LEFT */}
        <div className="persian-mats__left" ref={leftRef}>
          <span className="persian-mats__label">[ 05 / INTERIOR LUXURY ]</span>

          <h2 className="persian-mats__headline">
            PERSIAN ELEGANCE,{'\n'}
            <span className="persian-mats__headline--amber">MEET OFF-ROAD GRIT.</span>
          </h2>

          <p className="persian-mats__desc">
            Inspired by centuries of Persian craft, redesigned for modern off-roaders.
            Each mat is hand-finished with a rubberised anti-slip base.
          </p>

          {/* Swatches */}
          <div className="persian-mats__swatches-wrap">
            <div className="persian-mats__swatches">
              {SWATCHES.map(swatch => (
                <button
                  key={swatch.id}
                  className={`persian-mats__swatch${activeColor === swatch.id ? ' persian-mats__swatch--active' : ''}`}
                  style={{ backgroundColor: swatch.hex }}
                  onClick={() => setActiveColor(swatch.id)}
                  aria-label={swatch.label}
                />
              ))}
            </div>
            <span className="persian-mats__swatch-label">{activeLabel}</span>
          </div>

          {/* Features */}
          <ul className="persian-mats__features">
            {FEATURES.map(feat => (
              <li key={feat} className="persian-mats__feature-item">
                <Check size={20} className="persian-mats__feature-icon" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <button className="persian-mats__cta">EXPLORE MATS →</button>
        </div>

        {/* RIGHT */}
        <div className="persian-mats__right" ref={rightRef}>
          <div className="persian-mats__spline-wrap">
            <JeepViewer
              cameraPosition={[3, 2.5, 3.5]}
              cameraFov={42}
              initialPosition={[0, -0.8, 0]}
              initialRotation={[0, -0.4, 0]}
              initialScale={1.1}
              autoRotate={true}
              autoRotateSpeed={0.08}
              showShadow={true}
            />
            <div className="persian-mats__badge">HANDCRAFTED</div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default PersianMats;
