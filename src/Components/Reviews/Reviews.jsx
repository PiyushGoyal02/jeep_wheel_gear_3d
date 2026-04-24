import { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../../CSS_CODE/Reviews/Reviews.css';

gsap.registerPlugin(ScrollTrigger);

const REVIEWS = [
  {
    id: 1,
    name: 'Rahul Mehra',
    vehicle: 'Mahindra Thar Owner',
    rating: 5,
    text: "Best wheel net I've bought — my Thar looks tactical AF now. Quality is insane for the price. Will buy again.",
  },
  {
    id: 2,
    name: 'Priya Sharma',
    vehicle: 'Jeep Wrangler Owner',
    rating: 5,
    text: 'The Persian mats are next-level quality. Exactly like premium rugs inside my Wrangler. Waterproof and gorgeous.',
  },
  {
    id: 3,
    name: 'Arjun Singh',
    vehicle: 'Suzuki Jimny Owner',
    rating: 5,
    text: 'Customer service was 10/10, delivery was 3 days to Chandigarh. The camo net fits perfectly.',
  },
  {
    id: 4,
    name: 'Kavya Nair',
    vehicle: 'Force Gurkha Owner',
    rating: 5,
    text: 'My Gurkha looks absolutely different now. The desert camo net is a head-turner everywhere I go.',
  },
  {
    id: 5,
    name: 'Vikram Patel',
    vehicle: 'Land Rover Defender',
    rating: 5,
    text: 'Premium packaging, premium product. The accessories set is worth every rupee. Highly recommend.',
  },
];

const getInitials = (name) =>
  name
    .split(' ')
    .map(n => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

const getCardStyle = (distance) => {
  if (distance === 0) {
    return {
      transform: 'translateX(-50%) translateY(-50%) scale(1) translateZ(0px)',
      opacity: 1,
      filter: 'blur(0px)',
      zIndex: 10,
    };
  }
  if (Math.abs(distance) === 1) {
    const xShift = distance * 60;
    return {
      transform: `translateX(calc(-50% + ${xShift}px)) translateY(-50%) scale(0.9) translateZ(-80px)`,
      opacity: 0.6,
      filter: 'blur(1px)',
      zIndex: 5,
    };
  }
  const xShift = distance * 90;
  return {
    transform: `translateX(calc(-50% + ${xShift}px)) translateY(-50%) scale(0.8) translateZ(-160px)`,
    opacity: 0.3,
    filter: 'blur(2px)',
    zIndex: 1,
  };
};

const Reviews = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef(null);
  const sectionRef  = useRef(null);
  const headerRef   = useRef(null);
  const stackRef    = useRef(null);
  const navRef      = useRef(null);

  const goNext = useCallback(() => {
    setActiveIndex(i => (i + 1) % REVIEWS.length);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex(i => (i - 1 + REVIEWS.length) % REVIEWS.length);
  }, []);

  /* Auto-rotate */
  useEffect(() => {
    intervalRef.current = setInterval(goNext, 4000);
    return () => clearInterval(intervalRef.current);
  }, [goNext]);

  /* Pause on hover */
  const pauseAutoplay = () => clearInterval(intervalRef.current);
  const resumeAutoplay = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(goNext, 4000);
  };

  /* Scroll entrance animation */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const trig = { trigger: sectionRef.current, start: 'top 72%' };

      gsap.from(headerRef.current.children, {
        y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12,
        scrollTrigger: trig,
      });

      gsap.from(stackRef.current, {
        y: 60, opacity: 0, scale: 0.94, duration: 1, ease: 'power3.out',
        scrollTrigger: { ...trig, start: 'top 68%' },
      });

      gsap.from(navRef.current, {
        y: 30, opacity: 0, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { ...trig, start: 'top 62%' },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="reviews" className="reviews" ref={sectionRef}>
      <div className="reviews__container">

        {/* Header */}
        <div className="reviews__header" ref={headerRef}>
          <span className="reviews__section-label">[ 11 / TESTIMONIALS ]</span>
          <h2 className="reviews__headline">
            THE TRIBE{'\n'}
            <span className="reviews__headline--amber">SPEAKS.</span>
          </h2>
        </div>

        {/* Card stack */}
        <div
          className="reviews__stack"
          ref={stackRef}
          onMouseEnter={pauseAutoplay}
          onMouseLeave={resumeAutoplay}
        >
          {REVIEWS.map((review, idx) => {
            const distance = idx - activeIndex;
            const normalised =
              Math.abs(distance) > REVIEWS.length / 2
                ? distance - Math.sign(distance) * REVIEWS.length
                : distance;

            const cardStyle = getCardStyle(normalised);
            const isActive = normalised === 0;

            return (
              <article
                key={review.id}
                className={`reviews__card${isActive ? ' reviews__card--active' : ''}`}
                style={cardStyle}
                onClick={() => !isActive && setActiveIndex(idx)}
              >
                {/* Stars */}
                <div className="reviews__stars" aria-label={`${review.rating} stars`}>
                  {'★'.repeat(review.rating)}
                </div>

                {/* Quote */}
                <blockquote className="reviews__quote">
                  "{review.text}"
                </blockquote>

                {/* Author */}
                <div className="reviews__author">
                  <div className="reviews__avatar" aria-hidden="true">
                    {getInitials(review.name)}
                  </div>
                  <div className="reviews__author-info">
                    <span className="reviews__author-name">{review.name}</span>
                    <span className="reviews__author-vehicle">{review.vehicle}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Navigation */}
        <div className="reviews__nav" ref={navRef}>
          <button
            className="reviews__arrow"
            onClick={goPrev}
            aria-label="Previous review"
          >
            <ChevronLeft size={22} />
          </button>

          <div className="reviews__dots">
            {REVIEWS.map((_, idx) => (
              <button
                key={idx}
                className={`reviews__dot${activeIndex === idx ? ' reviews__dot--active' : ''}`}
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to review ${idx + 1}`}
              />
            ))}
          </div>

          <button
            className="reviews__arrow"
            onClick={goNext}
            aria-label="Next review"
          >
            <ChevronRight size={22} />
          </button>
        </div>

      </div>
    </section>
  );
};

export default Reviews;
