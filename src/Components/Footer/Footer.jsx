import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import '../../CSS_CODE/Footer/Footer.css';

/* ── Custom Instagram SVG ── */
const InstagramIcon = ({ size = 18 }) => (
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

/* ── Custom WhatsApp SVG ── */
const WhatsAppIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const QUICK_LINKS = [
  { label: 'Home',          href: '#hero'       },
  { label: 'Products',      href: '#products'   },
  { label: 'Camo Nets',     href: '#camo'       },
  { label: 'Persian Mats',  href: '#mats'       },
  { label: 'Customize',     href: '#customize'  },
  { label: 'Reviews',       href: '#reviews'    },
  { label: 'FAQ',           href: '#faq'        },
];

export default function Footer() {
  return (
    <footer className="ft">
      {/* ── Top 3-column section ──────────────────────────────── */}
      <div className="ft__top">
        {/* Col 1: Logo + tagline + socials */}
        <div className="ft__col ft__col--brand">
          <div className="ft__logo">WHEEL.GEAR</div>
          <p className="ft__tagline">Tactical. Premium. Built for the bold.</p>

          <div className="ft__socials">
            <a
              href="https://instagram.com/wheel.gear"
              target="_blank"
              rel="noopener noreferrer"
              className="ft__social-icon"
              aria-label="Instagram"
            >
              <InstagramIcon size={18} />
            </a>
            <a
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="ft__social-icon"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon size={18} />
            </a>
            <a
              href="mailto:hello@wheel.gear"
              className="ft__social-icon"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        {/* Col 2: Quick links */}
        <div className="ft__col">
          <h3 className="ft__col-title">QUICK LINKS</h3>
          <ul className="ft__links">
            {QUICK_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="ft__link">
                  <span className="ft__link-arrow">&rarr;</span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Contact */}
        <div className="ft__col">
          <h3 className="ft__col-title">CONTACT</h3>
          <ul className="ft__contact-list">
            <li className="ft__contact-item">
              <Mail size={14} className="ft__contact-icon" />
              <span>hello@wheel.gear</span>
            </li>
            <li className="ft__contact-item">
              <Phone size={14} className="ft__contact-icon" />
              <span>+91 98765 43210</span>
            </li>
            <li className="ft__contact-item">
              <MapPin size={14} className="ft__contact-icon" />
              <span>Ships from Mumbai, India</span>
            </li>
          </ul>

          {/* Pan-India badge */}
          <div className="ft__pan-india">
            <span className="ft__pan-india-dot" aria-hidden="true" />
            PAN-INDIA DELIVERY
          </div>
        </div>
      </div>

      {/* ── Divider ───────────────────────────────────────────── */}
      <div className="ft__divider" />

      {/* ── Bottom row ────────────────────────────────────────── */}
      <div className="ft__bottom">
        <span className="ft__copyright">
          &copy; 2026 WHEEL.GEAR. ALL RIGHTS RESERVED.
        </span>
        <span className="ft__credit">
          Built with &hearts; for Indian off-roaders
        </span>
      </div>

      {/* ── Artistic large text ───────────────────────────────── */}
      <div className="ft__art-text" aria-hidden="true">
        WHEEL.GEAR
      </div>
    </footer>
  );
}
