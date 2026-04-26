import "./ContactForm.css";

export default function ContactForm() {
  return (
    <section className="contact" id="contact">
      <div className="contact__overlay"></div>
      <div className="container contact__content">
        <h2>Запишитесь на подбор пары</h2>
        <p>Оставьте контакты - стилист Ital подберет обувь под ваш образ и сезон</p>
        <form className="contact__form" onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Ваше имя" required />
          <input type="tel" placeholder="Телефон / WhatsApp" required />
          <button type="submit" className="btn btn-primary">Получить консультацию</button>
        </form>
      </div>
    </section>
  );
}
