import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import JeepViewer from '../3d/JeepViewer';
import camoImg from '../../project_images/camo_wheel_neet/Screenshot_2026-04-23_at_3.25.09_PM-removebg-preview.png';
import persianImg from '../../project_images/PERSIAN_RED_MATS/Screenshot_2026-04-23_at_3.25.49_PM-removebg-preview.png';
import '../../CSS_CODE/FeaturedProducts/FeaturedProducts.css';

gsap.registerPlugin(ScrollTrigger);

function TiltImage({ src, alt }) {
  const imgRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    if (imgRef.current) {
      imgRef.current.style.transition = 'none';
      imgRef.current.style.transform =
        `perspective(500px) rotateY(${x * 28}deg) rotateX(${-y * 28}deg) scale(1.08)`;
    }
  };

  const handleMouseLeave = () => {
    if (imgRef.current) {
      imgRef.current.style.transition = 'transform 0.7s cubic-bezier(0.03, 0.98, 0.52, 0.99)';
      imgRef.current.style.transform =
        'perspective(500px) rotateY(0deg) rotateX(0deg) scale(1)';
    }
  };

  return (
    <div
      className="fp__card-img-wrapper"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <img ref={imgRef} src={src} alt={alt} className="fp__card-image" />
    </div>
  );
}

const PRODUCTS = [
  {
    id: 1,
    tag: 'BESTSELLER',
    name: 'CAMO WHEEL NET',
    desc: 'Army-grade camouflage net, UV-resistant, fits all wheel sizes from 15" to 26".',
    price: 'FROM ₹1,499',
    image: camoImg,
  },
  {
    id: 2,
    tag: 'NEW',
    name: 'PERSIAN RED MATS',
    desc: 'Premium handcrafted mats with rubberised anti-slip base. Machine washable.',
    price: 'FROM ₹2,999',
    image: persianImg,
  },
  {
    id: 3,
    tag: 'POPULAR',
    name: 'PREMIUM ACCESSORIES',
    desc: 'Cup holders, antenna covers, door organizers and precision-engineered extras.',
    price: 'FROM ₹499',
    viewer: {
      cameraPosition: [3, 1.2, 4.5],
      cameraFov: 36,
      initialPosition: [0, -0.8, 0],
      initialRotation: [0, 0.6, 0],
      initialScale: 0.9,
      autoRotateSpeed: 0.15,
    },
  },
];

export default function FeaturedProducts() {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const wrapper = sectionRef.current.querySelector('.fp__cards-wrapper');
      const cards = sectionRef.current.querySelectorAll('.fp__card');

      const getTotal = () => wrapper.scrollWidth - window.innerWidth + 96;

      gsap.to(wrapper, {
        x: () => -getTotal(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${getTotal()}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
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

    // Delay refresh so images and layout are fully settled
    const t = setTimeout(() => ScrollTrigger.refresh(), 200);

    return () => {
      clearTimeout(t);
      ctx.revert();
    };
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

                  {/* Image or 3D Preview */}
                  <div className="fp__card-spline">
                    {product.image ? (
                      <TiltImage src={product.image} alt={product.name} />
                    ) : (
                      <JeepViewer
                        cameraPosition={product.viewer.cameraPosition}
                        cameraFov={product.viewer.cameraFov}
                        initialPosition={product.viewer.initialPosition}
                        initialRotation={product.viewer.initialRotation}
                        initialScale={product.viewer.initialScale}
                        autoRotate={true}
                        autoRotateSpeed={product.viewer.autoRotateSpeed}
                        showShadow={false}
                      />
                    )}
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
