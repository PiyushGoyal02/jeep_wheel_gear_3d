import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Zap,
  Shield,
  Crosshair,
  Wrench,
  Infinity,
  Package,
} from 'lucide-react';
import '../../CSS_CODE/Features/Features.css';

gsap.registerPlugin(ScrollTrigger);

const featureData = [
  {
    Icon: Zap,
    title: 'Lightning Delivery',
    desc: '48-72 hours pan-India',
  },
  {
    Icon: Shield,
    title: 'Military-Grade',
    desc: 'UV-resistant, army fabrics',
  },
  {
    Icon: Crosshair,
    title: 'Custom Sizes',
    desc: '15" to 26" wheels',
  },
  {
    Icon: Wrench,
    title: 'Easy Install',
    desc: 'No tools required',
  },
  {
    Icon: Infinity,
    title: '10+ Year Life',
    desc: 'Built for the long haul',
  },
  {
    Icon: Package,
    title: 'Premium Packaging',
    desc: 'Gift-worthy unboxing',
  },
];

const Features = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = sectionRef.current.querySelectorAll('.features__card');
      const header = sectionRef.current.querySelectorAll(
        '.features__eyebrow, .features__heading'
      );

      gsap.fromTo(
        header,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );

      gsap.fromTo(
        cards,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="features" className="features" ref={sectionRef}>
      <div className="features__container">
        {/* Header */}
        <div className="features__header">
          <p className="features__eyebrow">[ 08 / WHY US ]</p>
          <h2 className="features__heading">
            ENGINEERED FOR
            <br />
            THE EXTREMES.
          </h2>
        </div>

        {/* Grid */}
        <div className="features__grid">
          {featureData.map(({ Icon, title, desc }) => (
            <div className="features__card" key={title}>
              <div className="features__card-icon">
                <Icon size={22} strokeWidth={1.5} />
              </div>
              <h3 className="features__card-title">{title}</h3>
              <p className="features__card-desc">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
