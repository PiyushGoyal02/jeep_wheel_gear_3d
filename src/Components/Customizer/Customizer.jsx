import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import JeepViewer from '../3d/JeepViewer';
import '../../CSS_CODE/Customizer/Customizer.css';

gsap.registerPlugin(ScrollTrigger);

const NET_TEXTURES = {
  Desert:         '/textures/camo-desert.jpg',
  Jungle:         '/textures/camo-jungle.jpg',
  Urban:          '/textures/camo-urban.jpg',
  'Stealth Black':'/textures/camo-stealth.jpg',
};

const BODY_COLORS = [
  { id: 'gunmetal', label: 'GUNMETAL',       hex: '#2a2d32', price: 0    },
  { id: 'white',    label: 'ARCTIC WHITE',   hex: '#f0f0f0', price: 0    },
  { id: 'olive',    label: 'TACTICAL OLIVE', hex: '#4A5D3A', price: 500  },
  { id: 'orange',   label: 'DESERT AMBER',   hex: '#FF6B1A', price: 1000 },
  { id: 'sand',     label: 'SAHARA SAND',    hex: '#C4A882', price: 500  },
  { id: 'black',    label: 'STEALTH BLACK',  hex: '#0A0A0B', price: 0    },
];

const NET_PATTERNS = ['Desert', 'Jungle', 'Urban', 'Stealth Black'];
const MAT_COLORS   = ['Persian Red', 'Classic Black', 'Desert Beige'];

const BASE      = 3999;
const NET_PRICE = { Desert: 1499, Jungle: 1699, Urban: 1499, 'Stealth Black': 1299 };
const MAT_PRICE = { 'Persian Red': 2999, 'Classic Black': 2499, 'Desert Beige': 2799 };

const Customizer = () => {
  const [bodyColor,   setBodyColor]   = useState('gunmetal');
  const [netPattern,  setNetPattern]  = useState('Desert');
  const [matColor,    setMatColor]    = useState('Persian Red');
  const [wheelSize,   setWheelSize]   = useState(18);
  const [totalPrice,  setTotalPrice]  = useState(BASE + NET_PRICE['Desert'] + MAT_PRICE['Persian Red']);
  const [saved,       setSaved]       = useState(false);

  const activeBodyColor = BODY_COLORS.find(c => c.id === bodyColor);
  const sectionRef  = useRef(null);
  const headerRef   = useRef(null);
  const leftPanelRef  = useRef(null);
  const centerRef   = useRef(null);
  const rightPanelRef = useRef(null);

  useEffect(() => {
    const bodyPremium = BODY_COLORS.find(c => c.id === bodyColor)?.price ?? 0;
    setTotalPrice(BASE + bodyPremium + NET_PRICE[netPattern] + MAT_PRICE[matColor]);
  }, [bodyColor, netPattern, matColor, wheelSize]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const trig = { trigger: sectionRef.current, start: 'top 72%' };

      gsap.from(headerRef.current.children, {
        y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12,
        scrollTrigger: trig,
      });

      gsap.from(leftPanelRef.current, {
        x: -60, opacity: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { ...trig, start: 'top 68%' },
      });

      gsap.from(centerRef.current, {
        y: 50, opacity: 0, scale: 0.96, duration: 1, ease: 'power3.out',
        scrollTrigger: { ...trig, start: 'top 70%' },
      });

      gsap.from(rightPanelRef.current, {
        x: 60, opacity: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { ...trig, start: 'top 68%' },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleShare = () => {
    const text = `My wheel.gear build:\nBody: ${activeBodyColor?.label}\nNet: ${netPattern}\nMat: ${matColor}\nWheel: ${wheelSize}"\nTotal: ₹${totalPrice.toLocaleString()}`;
    if (navigator.share) {
      navigator.share({ title: 'My wheel.gear Build', text });
    } else {
      navigator.clipboard.writeText(text);
    }
  };

  return (
    <section id="customize" className="cust" ref={sectionRef}>
      <div className="cust__container">

        {/* Top header */}
        <div className="cust__header" ref={headerRef}>
          <span className="cust__section-label">[ 07 / CUSTOMIZE ]</span>
          <h2 className="cust__headline">
            BUILD YOUR{'\n'}
            <span className="cust__headline--amber">BEAST.</span>
          </h2>
        </div>

        {/* 3-column layout */}
        <div className="cust__layout">

          {/* Left — Body Color */}
          <div className="cust__panel" ref={leftPanelRef}>
            <span className="cust__panel-title">BODY COLOR</span>
            <div className="cust__color-swatches">
              {BODY_COLORS.map(color => (
                <button
                  key={color.id}
                  className={`cust__color-swatch${bodyColor === color.id ? ' cust__color-swatch--active' : ''}`}
                  style={{ backgroundColor: color.hex }}
                  onClick={() => setBodyColor(color.id)}
                  title={color.label}
                  aria-label={color.label}
                />
              ))}
            </div>
            <span className="cust__color-label">{activeBodyColor?.label}</span>
          </div>

          {/* Center — 3D + Wheel Slider */}
          <div className="cust__center" ref={centerRef}>
            <div className="cust__spline-wrap">
              <JeepViewer
                cameraPosition={[5, 1.5, 5]}
                cameraFov={35}
                initialPosition={[0, -0.8, 0]}
                initialRotation={[0, 0.5, 0]}
                initialScale={1.2}
                autoRotate={true}
                autoRotateSpeed={0.2}
                showShadow={true}
                bodyColor={activeBodyColor?.hex}
                netTexture={NET_TEXTURES[netPattern]}
                showNet={true}
                wheelScale={1 + (wheelSize - 18) * 0.02}
              />
            </div>
            <div className="cust__wheel-slider">
              <div className="cust__wheel-header">
                <span className="cust__panel-title">WHEEL SIZE</span>
                <span className="cust__wheel-value">{wheelSize}"</span>
              </div>
              <input
                type="range"
                min={15}
                max={26}
                value={wheelSize}
                onChange={e => setWheelSize(Number(e.target.value))}
                className="cust__slider"
              />
              <div className="cust__slider-labels">
                <span>15"</span>
                <span>26"</span>
              </div>
            </div>
          </div>

          {/* Right — Net + Mat + Price + CTA */}
          <div className="cust__panel" ref={rightPanelRef}>

            {/* Net pattern */}
            <div className="cust__option-group">
              <span className="cust__panel-title">NET PATTERN</span>
              <div className="cust__net-options">
                {NET_PATTERNS.map(pattern => (
                  <button
                    key={pattern}
                    className={`cust__net-card${netPattern === pattern ? ' cust__net-card--active' : ''}`}
                    onClick={() => setNetPattern(pattern)}
                  >
                    {pattern}
                  </button>
                ))}
              </div>
            </div>

            {/* Mat color */}
            <div className="cust__option-group">
              <span className="cust__panel-title">MAT COLOR</span>
              <div className="cust__mat-chips">
                {MAT_COLORS.map(mat => (
                  <button
                    key={mat}
                    className={`cust__mat-chip${matColor === mat ? ' cust__mat-chip--active' : ''}`}
                    onClick={() => setMatColor(mat)}
                  >
                    {mat}
                  </button>
                ))}
              </div>
            </div>

            {/* Total price */}
            <div className="cust__price-block">
              <span className="cust__price">
                TOTAL: ₹{totalPrice.toLocaleString()}
              </span>
            </div>

            {/* CTAs */}
            <div className="cust__actions">
              <button className="cust__btn-save" onClick={handleSave}>
                {saved ? '✓ SAVED!' : 'SAVE BUILD →'}
              </button>
              <button className="cust__btn-share" onClick={handleShare}>SHARE BUILD</button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Customizer;
