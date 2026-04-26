import "./Catalog.css";
import PixelCard from "./PixelCard";

const categories = [
  { title: "Классические оксфорды", img: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=900&q=80" },
  { title: "Лоферы ручной работы", img: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=900&q=80" },
  { title: "Замшевые дерби", img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80" },
  { title: "Премиум кеды", img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=80" },
  { title: "Ботинки челси", img: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=900&q=80" },
  { title: "Сезонные новинки", img: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80" },
];

export default function Catalog() {
  return (
    <section className="catalog" id="catalog">
      <div className="container">
        <h2>Коллекция Ital</h2>
        <div className="catalog__grid">
          {categories.map((item, i) => (
            <PixelCard key={i} label={item.title}>
              <img src={item.img} alt={item.title} />
            </PixelCard>
          ))}
        </div>
      </div>
    </section>
  );
}
