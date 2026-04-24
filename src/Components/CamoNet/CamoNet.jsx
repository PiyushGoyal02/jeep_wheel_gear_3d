import { useEffect, useRef, useState, useMemo } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sun, Droplets, Scissors, Target } from 'lucide-react';
import JeepViewer from '../3d/JeepViewer';
import '../../CSS_CODE/CamoNet/CamoNet.css';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: '01',
    label: 'THE PROBLEM',
    headline: 'BORING\nSPARE WHEELS.',
    desc: "Every off-roader has it — a plain, ugly spare wheel that ruins the look of an otherwise beastly machine. You deserve better.",
    features: null,
  },
  {
    num: '02',
    label: 'THE SOLUTION',
    headline: 'ARMY-GRADE\nNETS.',
    desc: "Transform your spare into a tactical statement. Our nets are made from actual military-grade camouflage fabric — the same used in combat zones.",
    features: null,
  },
  {
    num: '03',
    label: 'THE DETAILS',
    headline: 'ENGINEERED\nTO LAST.',
    desc: "Every thread is chosen for durability and visual impact.",
    features: [
      { icon: Sun, text: 'UV-Resistant — 10+ years' },
      { icon: Droplets, text: 'Waterproof Military Weave' },
      { icon: Scissors, text: 'Custom-Cut for Your Wheel' },
      { icon: Target, text: '3 Terrain Patterns' },
    ],
  },
  {
    num: '04',
    label: 'CHOOSE YOUR TERRAIN',
    headline: 'PICK YOUR\nVIBE.',
    desc: "Three patterns. One mission: look tactical everywhere you go.",
    features: null,
  },
];

const TERRAIN = [
  { id: 'desert', label: 'Desert', color: '#C4A882', accentColor: '#C4A882', glow: 'rgba(196,168,130,0.18)' },
  { id: 'jungle', label: 'Jungle', color: '#4A5D3A', accentColor: '#6B9B50', glow: 'rgba(74,93,58,0.20)'   },
  { id: 'urban',  label: 'Urban',  color: '#5A5C62', accentColor: '#8BA0C0', glow: 'rgba(90,92,98,0.16)'   },
];

export default function CamoNet() {
  const sectionRef = useRef(null);
  const stepsRef = useRef([]);
  const [activeTerrain, setActiveTerrain] = useState('desert');

  const activeTData = TERRAIN.find((t) => t.id === activeTerrain);

  // Stable object refs — prevent R3F / GSAP timeline from resetting on every render
  const jeepProps = useMemo(() => ({
    cameraPosition: [0, 1, 5],
    initialPosition: [0, -0.8, 0],
    initialRotation: [0, 0, 0],
    scrollAnimation: {
      start: 'top top',
      end: 'bottom bottom',
      toRotation: [0, Math.PI * 1.1, 0],
      toPosition: [0, -0.8, 0],
      toScale: 1.1,
    },
  }), []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      stepsRef.current.forEach((step, i) => {
        if (!step) return;

        // Fade in as step enters
        gsap.fromTo(
          step,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: step,
              start: 'top 60%',
              end: 'top 20%',
              scrub: true,
            },
          }
        );

        // Fade out as step leaves (not for last step)
        if (i < STEPS.length - 1) {
          gsap.fromTo(
            step,
            { opacity: 1, y: 0 },
            {
              opacity: 0,
              y: -40,
              ease: 'power2.in',
              scrollTrigger: {
                trigger: step,
                start: 'bottom 60%',
                end: 'bottom 20%',
                scrub: true,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="cn" id="camo-nets" ref={sectionRef}>
      <div className="cn__inner">
        {/* Left sticky — scroll-synced 3D Jeep */}
        <div className="cn__left">
          {/* Terrain colour glow — animated behind the 3D model */}
          <div
            className="cn__terrain-glow"
            style={{ backgroundColor: activeTData.color }}
          />
          <JeepViewer
            cameraPosition={jeepProps.cameraPosition}
            cameraFov={40}
            initialPosition={jeepProps.initialPosition}
            initialRotation={jeepProps.initialRotation}
            initialScale={1}
            autoRotate={false}
            showShadow={true}
            sectionId="camo-nets"
            accentColor={activeTData.accentColor}
            scrollAnimation={jeepProps.scrollAnimation}
          />
        </div>

        {/* Right — step copy */}
        <div className="cn__right">
          {STEPS.map((step, i) => (
            <div
              className="cn__step"
              key={step.num}
              ref={(el) => (stepsRef.current[i] = el)}
            >
              {/* Step label */}
              <span className="cn__step-label">
                {step.num} / {step.label}
              </span>

              {/* Headline */}
              <h2 className="cn__step-headline">{step.headline}</h2>

              {/* Description */}
              <p className="cn__step-desc">{step.desc}</p>

              {/* Features list — step 03 */}
              {step.features && (
                <ul className="cn__features">
                  {step.features.map(({ icon: Icon, text }) => (
                    <li className="cn__feature-item" key={text}>
                      <span className="cn__feature-icon">
                        <Icon size={16} />
                      </span>
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Terrain swatches — step 04 */}
              {step.num === '04' && (
                <>
                  <div className="cn__terrain-swatches">
                    {TERRAIN.map((t) => (
                      <button
                        key={t.id}
                        className={`cn__swatch${activeTerrain === t.id ? ' cn__swatch--active' : ''}`}
                        style={{ '--swatch-color': t.color, '--swatch-ring': t.accentColor }}
                        onClick={() => setActiveTerrain(t.id)}
                        aria-label={t.label}
                        title={t.label}
                      >
                        <span className="cn__swatch-label">{t.label}</span>
                      </button>
                    ))}
                  </div>

                  <button className="cn__order-btn">
                    ORDER NOW &rarr;
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
