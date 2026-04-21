import '../../CSS_CODE/shared/SplinePlaceholder.css';

const SplinePlaceholder = ({
  label = '3D SCENE',
  description = 'Spline scene will render here',
  height = '100%',
}) => (
  <div className="sp-placeholder" style={{ height }}>
    <div className="sp-placeholder__grid" />

    <div className="sp-placeholder__content">
      <div className="sp-placeholder__icon">
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
          <rect
            x="10"
            y="10"
            width="40"
            height="40"
            stroke="var(--accent-amber)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <path
            d="M30 10 L30 50 M10 30 L50 30"
            stroke="var(--accent-amber)"
            strokeWidth="1"
            opacity="0.3"
          />
          <circle
            cx="30"
            cy="30"
            r="4"
            fill="none"
            stroke="var(--accent-amber)"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className="sp-placeholder__label">[ {label} ]</div>
      <div className="sp-placeholder__desc">{description}</div>

      <div className="sp-placeholder__status">
        <span className="sp-placeholder__dot" />
        AWAITING 3D INTEGRATION
      </div>
    </div>
  </div>
);

export default SplinePlaceholder;
