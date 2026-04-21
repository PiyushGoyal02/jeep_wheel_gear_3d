import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import SplinePlaceholder from '../shared/SplinePlaceholder';
import '../../CSS_CODE/FeaturedProducts/FeaturedProducts.css';

gsap.registerPlugin(ScrollTrigger);

const PRODUCTS = [
  {
    id: 1,
    tag: 'BESTSELLER',
    name: 'CAMO WHEEL NET',
    desc: 'Army-grade camouflage net, UV-resistant, fits all wheel sizes from 15" to 26".',
    price: 'FROM ₹1,499',
    splineLabel: 'CAMO NET 3D',
    splineDesc: 'Rotating camo net reveal animation',
  },
  {
    id: 2,
    tag: 'NEW',
    name: 'PERSIAN RED MATS',
    desc: 'Premium handcrafted mats with rubberised anti-slip base. Machine washable.',
    price: 'FROM ₹2,999',
    splineLabel: 'PERSIAN MATS 3D',
    splineDesc: 'Top-down mat layout animation',
  },
  {
    id: 3,
    tag: 'POPULAR',
    name: 'PREMIUM ACCESSORIES',
    desc: 'Cup holders, antenna covers, door organizers and precision-engineered extras.',
    price: 'FROM ₹499',
    splineLabel: 'ACCESSORIES 3D',
    splineDesc: 'Accessory showcase animation',
  },
];

export default function FeaturedProducts() {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const wrapper = sectionRef.current.querySelector('.fp__cards-wrapper');
      const cards = sectionRef.current.querySelectorAll('.fp__card');

      ScrollTrigger.refresh();

      const totalScroll = wrapper.scrollWidth - window.innerWidth + 96;

      gsap.to(wrapper, {
        x: -totalScroll,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${totalScroll}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => setProgress(Math.round(self.progress * 100)),
        },
      });

      gsap.from(cards, {
        opacity: 0,
        y: 60,
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="fp" id="products" ref={sectionRef}>
      <div className="fp__container">
        <div className="fp__inner">
          {/* Left sticky panel */}
          <div className="fp__left">
            <span className="fp__section-label">[ 03 / OUR LINEUP ]</span>
            <h2 className="fp__title">
              FEATURED<br />
              <span className="fp__title-accent">GEAR</span>
            </h2>
            <p className="fp__subtitle">
              Tactical accessories engineered for the trail.
            </p>

            {/* Progress bar */}
            <div className="fp__progress-bar">
              <div
                className="fp__progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="fp__progress-label">
              <span>{progress}%</span>
              <span>SCROLL</span>
            </div>
          </div>

          {/* Right scrolling cards */}
          <div className="fp__right">
            <div className="fp__cards-wrapper">
              {PRODUCTS.map((product) => (
                <div className="fp__card" key={product.id}>
                  {/* Tag badge */}
                  <span className="fp__card-tag">{product.tag}</span>

                  {/* 3D Preview */}
                  <div className="fp__card-spline">
                    <SplinePlaceholder
                      label={product.splineLabel}
                      description={product.splineDesc}
                      height="280px"
                    />
                  </div>

                  {/* Product info */}
                  <h3 className="fp__card-name">{product.name}</h3>
                  <p className="fp__card-desc">{product.desc}</p>
                  <p className="fp__card-price">{product.price}</p>

                  {/* CTA */}
                  <div className="fp__card-cta">
                    <span>SHOP NOW</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
