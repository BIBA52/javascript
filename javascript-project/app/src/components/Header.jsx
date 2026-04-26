import "./Header.css";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="header__inner">
        <a href="#top" className="header__logo">
          <img src="/img/logo.svg" alt="Ital" />
        </a>

        <nav className={`nav ${open ? "nav--open" : ""}`}>
          <a href="#catalog" onClick={() => setOpen(false)}>Модели</a>
          <a href="#collection" onClick={() => setOpen(false)}>Лукбук</a>
          <a href="#about" onClick={() => setOpen(false)}>Преимущества</a>
          <a href="#contact" onClick={() => setOpen(false)}>Заказ</a>
        </nav>

        <a href="#contact" className="header__cta">Подобрать пару</a>

        <button className="burger" onClick={() => setOpen(!open)}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
