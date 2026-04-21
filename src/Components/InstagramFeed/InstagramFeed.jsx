import '../../CSS_CODE/InstagramFeed/InstagramFeed.css';

/* ── Custom Instagram SVG ── */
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

/* ── Custom Heart SVG ── */
const HeartIcon = ({ size = 40 }) => (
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
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const POSTS = [
  { id: 1, color: '#1C2820', caption: 'Desert run, Jaisalmer.' },
  { id: 2, color: '#1A1A1C', caption: 'Urban warrior look.' },
  { id: 3, color: '#201C18', caption: 'Persian Red inside.' },
  { id: 4, color: '#141C14', caption: 'Jungle camo, Coorg.' },
  { id: 5, color: '#1C1820', caption: 'Full build reveal.' },
  { id: 6, color: '#1A1C18', caption: 'Thar edition.' },
  { id: 7, color: '#181820', caption: 'Accessories drop.' },
  { id: 8, color: '#201818', caption: 'Off-road weekend.' },
  { id: 9, color: '#181C20', caption: 'New arrival.' },
];

export default function InstagramFeed() {
  return (
    <section id="instagram" className="igf">
      <div className="igf__container">
        {/* Header */}
        <div className="igf__header">
          <div className="igf__handle-row">
            <span className="igf__icon-wrap">
              <InstagramIcon size={22} />
            </span>
            <h2 className="igf__handle">@WHEEL.GEAR ON THE GRAM</h2>
          </div>
          <p className="igf__follower-count">3,096 followers and counting</p>
        </div>

        {/* Grid */}
        <div className="igf__grid">
          {POSTS.map((post) => (
            <div
              key={post.id}
              className="igf__post"
              style={{ backgroundColor: post.color }}
              role="img"
              aria-label={post.caption}
            >
              {/* Placeholder label */}
              <span className="igf__post-placeholder">[ POST {post.id} ]</span>

              {/* Hover overlay */}
              <div className="igf__overlay">
                <div className="igf__overlay-heart">
                  <HeartIcon size={40} />
                </div>
                <span className="igf__overlay-caption">{post.caption}</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="igf__cta-row">
          <a
            href="https://instagram.com/wheel.gear"
            target="_blank"
            rel="noopener noreferrer"
            className="igf__cta-btn"
          >
            FOLLOW US ON INSTAGRAM &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
