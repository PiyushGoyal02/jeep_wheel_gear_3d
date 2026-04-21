import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sun, Droplets, Scissors, Target } from 'lucide-react';
import SplinePlaceholder from '../shared/SplinePlaceholder';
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
  { id: 'desert', label: 'Desert', color: '#C4A882' },
  { id: 'jungle', label: 'Jungle', color: '#4A5D3A' },
  { id: 'urban', label: 'Urban', color: '#5A5C62' },
];

export default function CamoNet() {
  const sectionRef = useRef(null);
  const stepsRef = useRef([]);
  const [activeTerrain, setActiveTerrain] = useState('desert');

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
        {/* Left sticky — Spline viewer */}
        <div className="cn__left">
          <SplinePlaceholder
            label="JEEP REAR VIEW"
            description="Scroll-sync camo net wrap animation"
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
                        style={{ '--swatch-color': t.color }}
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
