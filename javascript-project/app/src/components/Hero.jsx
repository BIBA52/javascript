import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__image"></div>
      <div className="hero__content">
        <p className="hero__badge">Italian Craft Since 1989</p>
        <h1>Ital</h1>
        <p>
          Премиальная итальянская обувь: ручная отделка, натуральная кожа и точная посадка.
        </p>
        <a href="#catalog" className="btn btn-primary">Смотреть коллекцию</a>
      </div>
    </section>
  );
}
