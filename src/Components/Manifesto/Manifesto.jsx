import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../../CSS_CODE/Manifesto/Manifesto.css';

gsap.registerPlugin(ScrollTrigger);

const Manifesto = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const lines = sectionRef.current.querySelectorAll('.manifesto__line-inner');
      const extras = sectionRef.current.querySelectorAll(
        '.manifesto__pre, .manifesto__signature, .manifesto__rule'
      );

      gsap.fromTo(
        lines,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );

      gsap.fromTo(
        extras,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.12,
          delay: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="manifesto" className="manifesto" ref={sectionRef}>
      {/* Corner vignettes handled via CSS pseudo-elements */}

      <div className="manifesto__inner">
        {/* Left vertical rule */}
        <div className="manifesto__rule" />

        <div className="manifesto__body">
          {/* Pre-headline */}
          <p className="manifesto__pre">// THE WHEEL.GEAR PHILOSOPHY</p>

          {/* Giant quote */}
          <h2 className="manifesto__quote">
            <span className="manifesto__line">
              <span className="manifesto__line-inner">WE DON&apos;T MAKE</span>
            </span>
            <span className="manifesto__line">
              <span className="manifesto__line-inner">ACCESSORIES.</span>
            </span>
            <span className="manifesto__line">
              <span className="manifesto__line-inner manifesto__line-inner--amber">
                WE MAKE STATEMENTS.
              </span>
            </span>
          </h2>

          {/* Signature */}
          <p className="manifesto__signature">— EST. 2023</p>
        </div>
      </div>
    </section>
  );
};

export default Manifesto;
