import { ArrowRight, Play } from 'lucide-react';

const HeroContent = () => (
  <div className="hero-content">

    {/* Tactical label */}
    <div className="hero-label">
      <span className="label-bracket" aria-hidden="true">[</span>
      <span className="label-text">PREMIUM ACCESSORIES</span>
      <span className="label-bracket" aria-hidden="true">]</span>
    </div>

    {/* Headline — overflow:hidden wrapper = GSAP text-rise reveal */}
    <h1 className="hero-headline">
      <span className="headline-wrap">
        <span className="headline-line">BUILT FOR</span>
      </span>
      <span className="headline-wrap">
        <span className="headline-line headline-accent">THE BOLD.</span>
      </span>
    </h1>

    {/* Subtext */}
    <p className="hero-subtext">
      Army-grade nets. Persian-crafted mats.
      <br />
      Every inch engineered for the road less traveled.
    </p>

    {/* CTAs */}
    <div className="hero-ctas">
      <button className="btn-primary" aria-label="Explore our gear collection">
        <span>EXPLORE GEAR</span>
        <ArrowRight size={18} className="btn-icon" aria-hidden="true" />
      </button>

      <button className="btn-ghost" aria-label="Watch brand film">
        <Play size={14} fill="currentColor" aria-hidden="true" />
        <span>WATCH FILM</span>
      </button>
    </div>

  </div>
);

export default HeroContent;
