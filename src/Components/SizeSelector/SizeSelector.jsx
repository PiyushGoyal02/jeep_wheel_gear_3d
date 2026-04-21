import { useState } from 'react';
import SplinePlaceholder from '../shared/SplinePlaceholder';
import '../../CSS_CODE/SizeSelector/SizeSelector.css';

const VEHICLES = [
  'Mahindra Thar',
  'Jeep Wrangler',
  'Suzuki Jimny',
  'Land Rover Defender',
  'Toyota Fortuner',
  'Isuzu D-Max',
  'Force Gurkha',
  'Maruti Gypsy',
  'Land Cruiser',
  'Ford Endeavour',
  'Hyundai Creta 4WD',
  'KIA Sonet',
];

export default function SizeSelector() {
  const [size, setSize] = useState(17);

  // Compute slider fill percentage for CSS
  const fillPercent = ((size - 15) / (26 - 15)) * 100;

  return (
    <section className="ss" id="customize">
      <div className="ss__container">
        {/* Left column */}
        <div className="ss__left">
          <span className="ss__section-label">[ 06 / SIZE SELECTOR ]</span>

          <h2 className="ss__headline">
            ANY WHEEL.<br />
            <span className="ss__headline-accent">ANY SIZE.</span>
          </h2>

          <p className="ss__subtext">
            From compact city cars to full-size expedition rigs — we&rsquo;ve got your wheel covered.
          </p>

          {/* Size display */}
          <div className="ss__size-display">
            <span className="ss__size-number">{size}</span>
            <span className="ss__size-unit">&Prime;</span>
          </div>

          {/* Range slider */}
          <div className="ss__slider-wrap">
            <input
              type="range"
              className="ss__slider"
              min={15}
              max={26}
              step={1}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              style={{ '--fill-percent': `${fillPercent}%` }}
              aria-label="Wheel size in inches"
            />
            <div className="ss__slider-range">
              <span>15&Prime;</span>
              <span className="ss__slider-hint">WHEEL SIZE IN INCHES</span>
              <span>26&Prime;</span>
            </div>
          </div>

          {/* Compatibility marquee */}
          <div className="ss__compat">
            <span className="ss__compat-label">COMPATIBLE WITH</span>
            <div className="ss__marquee">
              <div className="ss__marquee-track">
                {/* Duplicate list for seamless loop */}
                {[...VEHICLES, ...VEHICLES].map((v, i) => (
                  <span className="ss__marquee-item" key={i}>
                    {v}
                    <span className="ss__marquee-bullet" aria-hidden="true">&bull;</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="ss__right">
          <SplinePlaceholder
            label="WHEEL SIZE 3D"
            description="Scales dynamically with slider"
            height="500px"
          />
          <p className="ss__price-hint">
            NETS FROM <span className="ss__price-value">&#8377;1,499</span>
          </p>
        </div>
      </div>
    </section>
  );
}
