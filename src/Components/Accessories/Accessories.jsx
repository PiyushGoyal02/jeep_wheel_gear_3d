import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import cupholderImg      from '../../project_images/cupholder.png';
import antennaImg        from '../../project_images/Antenna Covers.png';
import doorOrgImg        from '../../project_images/Door Organizers.png';
import gearKnobImg       from '../../project_images/Tactical Gear Knob.png';
import pedalImg          from '../../project_images/Pedal Covers.png';
import keychainImg       from '../../project_images/keychain.png';
import '../../CSS_CODE/Accessories/Accessories.css';

gsap.registerPlugin(ScrollTrigger);

const ACCESSORIES = [
  { id: 1, name: 'Cup Holder Pro',     desc: 'Dual mount, fits all bottle sizes',  price: '₹699',   image: cupholderImg  },
  { id: 2, name: 'Antenna Covers',     desc: '4-piece set, matte black finish',    price: '₹299',   image: antennaImg    },
  { id: 3, name: 'Door Organizers',    desc: 'Magnetic, water-resistant fabric',   price: '₹899',   image: doorOrgImg    },
  { id: 4, name: 'Tactical Gear Knob', desc: 'Billet aluminum, 5 finishes',        price: '₹1,299', image: gearKnobImg   },
  { id: 5, name: 'Pedal Covers',       desc: 'Anti-slip rubber, universal fit',    price: '₹549',   image: pedalImg      },
  { id: 6, name: 'Keychain Set',       desc: 'Tactical G-hook, engraved logo',     price: '₹199',   image: keychainImg   },
];

const Accessories = () => {
  const sectionRef = useRef(null);
  const gridRef    = useRef(null);

  useEffect(() => {
    const cards = gridRef.current.querySelectorAll('.acc__card');

    /* ── 3D tilt handlers ── */
    const handleMouseMove = (e, card) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(10px)`;
    };

    const handleMouseLeave = (card) => {
      card.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) translateZ(0)';
    };

    const moveListeners   = [];
    const leaveListeners  = [];

    cards.forEach(card => {
      const onMove  = (e) => handleMouseMove(e, card);
      const onLeave = ()  => handleMouseLeave(card);
      card.addEventListener('mousemove',  onMove);
      card.addEventListener('mouseleave', onLeave);
      moveListeners.push({ card, onMove });
      leaveListeners.push({ card, onLeave });
    });

    /* ── GSAP stagger fade-in ── */
    const ctx = gsap.context(() => {
      gsap.from(cards, {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      moveListeners.forEach(({ card, onMove })   => card.removeEventListener('mousemove',  onMove));
      leaveListeners.forEach(({ card, onLeave }) => card.removeEventListener('mouseleave', onLeave));
    };
  }, []);

  return (
    <section id="accessories" className="acc" ref={sectionRef}>
      <div className="acc__container">

        {/* Header */}
        <div className="acc__header">
          <span className="acc__section-label">[ 06 / ACCESSORIES ]</span>
          <h2 className="acc__headline">
            SMALL DETAILS.{'\n'}
            <span className="acc__headline--amber">BIG IMPACT.</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="acc__grid" ref={gridRef}>
          {ACCESSORIES.map(item => (
            <article key={item.id} className="acc__card">
              <div className="acc__card-visual">
                <img
                  src={item.image}
                  alt={item.name}
                  className="acc__card-img"
                />
              </div>
              <div className="acc__card-body">
                <h3 className="acc__card-name">{item.name}</h3>
                <p className="acc__card-desc">{item.desc}</p>
                <span className="acc__card-price">{item.price}</span>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Accessories;
