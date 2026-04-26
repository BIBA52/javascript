import "./PixelCard.css";

export default function PixelCard({ children, label }) {
  return (
    <div className="pixel-card">
      {children}
      <div className="pixel-card__overlay">
        <span className="pixel-card__label">{label}</span>
      </div>
    </div>
  );
}
