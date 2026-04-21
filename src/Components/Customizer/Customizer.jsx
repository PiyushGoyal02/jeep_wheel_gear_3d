import { useState, useEffect } from 'react';
import SplinePlaceholder from '../shared/SplinePlaceholder';
import '../../CSS_CODE/Customizer/Customizer.css';

const BODY_COLORS = [
  { id: 'gunmetal', label: 'Gunmetal',       hex: '#2a2d32' },
  { id: 'white',    label: 'Arctic White',   hex: '#f0f0f0' },
  { id: 'olive',    label: 'Olive Drab',     hex: '#4A5D3A' },
  { id: 'orange',   label: 'Blazing Orange', hex: '#FF6B1A' },
  { id: 'sand',     label: 'Desert Sand',    hex: '#C4A882' },
  { id: 'black',    label: 'Stealth Black',  hex: '#0A0A0B' },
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

  const activeBodyColor = BODY_COLORS.find(c => c.id === bodyColor);

  useEffect(() => {
    setTotalPrice(BASE + NET_PRICE[netPattern] + MAT_PRICE[matColor]);
  }, [bodyColor, netPattern, matColor, wheelSize]);

  return (
    <section id="customize" className="cust">
      <div className="cust__container">

        {/* Top header */}
        <div className="cust__header">
          <span className="cust__section-label">[ 07 / CUSTOMIZE ]</span>
          <h2 className="cust__headline">
            BUILD YOUR{'\n'}
            <span className="cust__headline--amber">BEAST.</span>
          </h2>
        </div>

        {/* 3-column layout */}
        <div className="cust__layout">

          {/* Left — Body Color */}
          <div className="cust__panel">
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
          <div className="cust__center">
            <div className="cust__spline-wrap">
              <SplinePlaceholder
                label="CUSTOMIZABLE JEEP"
                description="Full interactive 3D customizer"
                height="460px"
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
          <div className="cust__panel">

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
              <button className="cust__btn-save">SAVE BUILD →</button>
              <button className="cust__btn-share">SHARE BUILD</button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Customizer;
