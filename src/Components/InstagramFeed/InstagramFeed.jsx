/*
 * ═══════════════════════════════════════════════════════════════
 *  HOW TO SWAP WITH REAL INSTAGRAM IMAGES LATER
 * ═══════════════════════════════════════════════════════════════
 *
 *  When you have real Instagram post images:
 *
 *  1. Place images in: public/instagram/post-1.jpg, post-2.jpg, etc.
 *  2. Update POSTS array:
 *
 *     const POSTS = [
 *       { id: 1, image: '/instagram/post-1.jpg', likes: '2.1K', comments: '48' },
 *       { id: 2, image: '/instagram/post-2.jpg', likes: '1.8K', comments: '32' },
 *       ...
 *     ];
 *
 *  3. Replace renderPost function with:
 *
 *     const renderPost = (post) => (
 *       <img src={post.image} alt="Instagram post" className="post-image" />
 *     );
 *
 *  4. Add CSS:
 *     .post-image { width: 100%; height: 100%; object-fit: cover; }
 *
 * ═══════════════════════════════════════════════════════════════
 */

import { Crosshair, Heart, MessageCircle, Phone, ArrowUpRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../../CSS_CODE/InstagramFeed/InstagramFeed.css';

gsap.registerPlugin(ScrollTrigger);

const InstagramIcon = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
  </svg>
);

const POSTS = [
  { id: 1, type: 'product-showcase', likes: '2.1K', comments: '48' },
  { id: 2, type: 'quote-card',       likes: '1.8K', comments: '32' },
  { id: 3, type: 'stats',            likes: '3.2K', comments: '91' },
  { id: 4, type: 'pattern-art',      likes: '1.5K', comments: '27' },
  { id: 5, type: 'persian-mats',     likes: '2.7K', comments: '64' },
  { id: 6, type: 'cta',              likes: '1.9K', comments: '55' },
];

const InstagramFeed = () => {
  const sectionRef = useRef(null);
  const headerRef  = useRef(null);
  const gridRef    = useRef(null);
  const ctaRef     = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const trig = { trigger: sectionRef.current, start: 'top 75%' };

      gsap.from(headerRef.current.children, {
        y: 30, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.1,
        scrollTrigger: trig,
      });

      gsap.from(gridRef.current.children, {
        y: 60, opacity: 0, duration: 0.8, ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: { ...trig, start: 'top 70%' },
      });

      gsap.from(ctaRef.current, {
        y: 20, opacity: 0, duration: 0.6, ease: 'power3.out',
        scrollTrigger: { ...trig, start: 'top 60%' },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const renderPost = (post) => {
    switch (post.type) {
      case 'product-showcase':
        return (
          <div className="post-content post-camo">
            <div className="post-badge">BESTSELLER</div>
            <Crosshair className="post-corner-icon" size={20} />
            <div className="post-camo-text">
              <div className="post-line-1">CAMO</div>
              <div className="post-line-2">NET.</div>
            </div>
            <div className="post-watermark">wheel.gear</div>
          </div>
        );

      case 'quote-card':
        return (
          <div className="post-content post-quote">
            <div className="post-amber-glow"></div>
            <div className="post-label-top">// THE BOLD</div>
            <div className="post-quote-text">
              <span className="quote-line-1">Built for the</span>
              <span className="quote-line-2">ROAD LESS</span>
              <span className="quote-line-3">TRAVELED.</span>
            </div>
            <div className="post-signature">
              <span className="sig-line"></span>
              <span className="sig-text">— WHEEL.GEAR</span>
            </div>
          </div>
        );

      case 'stats':
        return (
          <div className="post-content post-stats">
            <div className="post-grid-bg"></div>
            <div className="post-label-top amber">[ MILESTONE ]</div>
            <div className="post-stat-number">500+</div>
            <div className="post-stat-label">CITIES SERVED</div>
            <div className="post-stats-dots">
              <span style={{ background: '#FF7A1A' }}></span>
              <span style={{ background: '#F5F5F0' }}></span>
              <span style={{ background: '#6B6B70' }}></span>
            </div>
            <div className="post-stats-vertical">PAN INDIA DELIVERY</div>
          </div>
        );

      case 'pattern-art':
        return (
          <div className="post-content post-pattern">
            <div className="post-pattern-overlay"></div>
            <div className="post-label-top amber post-corner-label">ARMY FABRIC</div>
            <div className="post-pattern-text">
              <div className="pattern-line-1">TACTICAL</div>
              <div className="pattern-line-2">GRADE</div>
            </div>
            <div className="post-pattern-dots">
              <span></span><span></span><span></span><span></span><span></span>
            </div>
          </div>
        );

      case 'persian-mats':
        return (
          <div className="post-content post-persian">
            <div className="post-persian-pattern"></div>
            <div className="post-persian-overlay"></div>
            <div className="post-price-tag">₹2,999</div>
            <div className="post-persian-info">
              <div className="persian-name">PERSIAN RED</div>
              <div className="persian-sub">Premium Mats</div>
            </div>
          </div>
        );

      case 'cta':
        return (
          <div className="post-content post-cta">
            <div className="post-cta-noise"></div>
            <ArrowUpRight className="post-cta-arrow" size={32} />
            <div className="post-cta-text">
              <div className="cta-line-1">DM TO</div>
              <div className="cta-line-2">ORDER</div>
            </div>
            <div className="post-cta-footer">
              <MessageCircle size={16} />
              <Phone size={16} />
              <span className="cta-handle">→ @wheel.gear</span>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section id="instagram" className="instagram-feed-section" ref={sectionRef}>
      <div className="ig-header" ref={headerRef}>
        <div className="ig-title-wrap">
          <span className="ig-icon"><InstagramIcon size={36} /></span>
          <h2 className="ig-title">@WHEEL.GEAR ON THE GRAM</h2>
        </div>
        <p className="ig-subtitle">3,096 followers and counting</p>
      </div>

      <div className="ig-grid" ref={gridRef}>
        {POSTS.map((post) => (
          <a
            key={post.id}
            href="https://instagram.com/wheel.gear"
            target="_blank"
            rel="noopener noreferrer"
            className="ig-post"
          >
            {renderPost(post)}

            <div className="ig-hover-overlay">
              <div className="ig-stats">
                <span className="ig-stat">
                  <Heart size={18} fill="currentColor" />
                  {post.likes}
                </span>
                <span className="ig-stat">
                  <MessageCircle size={18} fill="currentColor" />
                  {post.comments}
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="ig-cta-footer" ref={ctaRef}>
        <a
          href="https://instagram.com/wheel.gear"
          target="_blank"
          rel="noopener noreferrer"
          className="ig-follow-btn"
        >
          <InstagramIcon size={18} />
          FOLLOW US
          <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
};

export default InstagramFeed;
