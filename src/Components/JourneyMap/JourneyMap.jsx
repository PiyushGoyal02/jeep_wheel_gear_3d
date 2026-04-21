import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../../CSS_CODE/JourneyMap/JourneyMap.css';

gsap.registerPlugin(ScrollTrigger);

const CITIES = [
  { name: 'Delhi',     cx: 195, cy: 75,  labelX: 205, labelY: 79  },
  { name: 'Jaipur',   cx: 155, cy: 105, labelX: 165, labelY: 109 },
  { name: 'Ahmedabad',cx: 105, cy: 170, labelX: 115, labelY: 174 },
  { name: 'Kolkata',  cx: 285, cy: 150, labelX: 295, labelY: 154 },
  { name: 'Mumbai',   cx: 105, cy: 230, labelX: 115, labelY: 234 },
  { name: 'Pune',     cx: 120, cy: 250, labelX: 130, labelY: 254 },
  { name: 'Hyderabad',cx: 185, cy: 295, labelX: 195, labelY: 299 },
  { name: 'Chennai',  cx: 210, cy: 390, labelX: 220, labelY: 394 },
  { name: 'Bangalore',cx: 180, cy: 360, labelX: 190, labelY: 364 },
];

const STATS = [
  { label: '500+ CITIES' },
  { label: '3,000+ CUSTOMERS' },
  { label: '100% PAN-INDIA' },
];

export default function JourneyMap() {
  const sectionRef  = useRef(null);
  const routeRef    = useRef(null);
  const dotsRef     = useRef([]);

  useEffect(() => {
    const route = routeRef.current;
    if (!route) return;

    const length = route.getTotalLength?.() ?? 1000;

    gsap.set(route, { strokeDasharray: length, strokeDashoffset: length });

    const routeTween = gsap.to(route, {
      strokeDashoffset: 0,
      duration: 2,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 70%',
        end: 'center 40%',
        scrub: 1,
      },
    });

    const dotTween = gsap.fromTo(
      dotsRef.current,
      { scale: 0, transformOrigin: '50% 50%' },
      {
        scale: 1,
        duration: 0.4,
        stagger: 0.1,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 65%',
        },
      }
    );

    return () => {
      routeTween.scrollTrigger?.kill();
      dotTween.scrollTrigger?.kill();
    };
  }, []);

  return (
    <section id="journey" className="jm" ref={sectionRef}>
      <div className="jm__container">
        {/* Header */}
        <div className="jm__header">
          <span className="jm__tag">[ 09 / PAN-INDIA ]</span>
          <h2 className="jm__title">
            DELIVERED ACROSS<br />INDIA.
          </h2>
        </div>

        {/* Stats row */}
        <div className="jm__stats">
          {STATS.map((s) => (
            <div key={s.label} className="jm__badge">
              {s.label}
            </div>
          ))}
        </div>

        {/* Map */}
        <div className="jm__map-wrapper">
          <svg
            viewBox="0 0 400 480"
            className="jm__map"
            fill="none"
            aria-label="India delivery map"
          >
            {/* India outline */}
            <path
              className="jm__outline"
              d="M 140,20 L 175,10 L 220,15 L 260,25 L 290,50 L 310,70 L 335,85 L 360,100 L 375,130 L 370,165 L 355,185 L 375,210 L 365,240 L 340,270 L 310,295 L 285,325 L 255,360 L 225,395 L 200,430 L 185,460 L 175,445 L 155,410 L 130,375 L 100,335 L 75,295 L 55,255 L 40,215 L 35,175 L 45,145 L 65,115 L 85,90 L 110,65 L 140,40 Z"
              stroke="var(--border-subtle)"
              strokeWidth="1.5"
              fill="rgba(255,255,255,0.02)"
            />

            {/* Animated delivery route */}
            <path
              ref={routeRef}
              className="jm__route"
              d="M 175,60 L 270,80 L 300,160 L 200,200 L 100,220 L 130,320 L 200,400"
              stroke="var(--accent-amber)"
              strokeWidth="1.5"
              fill="none"
              strokeDasharray="6 4"
              opacity="0.7"
            />

            {/* City dots + labels */}
            {CITIES.map((city, i) => (
              <g key={city.name} className="jm__city-group">
                <circle
                  ref={(el) => { dotsRef.current[i] = el; }}
                  cx={city.cx}
                  cy={city.cy}
                  r="5"
                  fill="var(--accent-amber)"
                  className="jm__city-dot"
                />
                <text
                  x={city.labelX}
                  y={city.labelY}
                  className="jm__city-label"
                >
                  {city.name}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
