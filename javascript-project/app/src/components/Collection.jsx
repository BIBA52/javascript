import "./Collection.css";
import PixelCard from "./PixelCard";

const photos = [
  { src: "https://images.unsplash.com/photo-1556048219-bb6978360b84?auto=format&fit=crop&w=900&q=80", label: "Milano Classic" },
  { src: "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=900&q=80", label: "Roma Loafer" },
  { src: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80", label: "Torino Suede" },
  { src: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=900&q=80", label: "Napoli Drive" },
  { src: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=900&q=80", label: "Veneto Prime" },
  { src: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=900&q=80", label: "Siena Urban" },
  { src: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80", label: "Florence Sport" },
  { src: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=900&q=80", label: "Palermo Signature" },
];

export default function Collection() {
  return (
    <section className="collection" id="collection">
      <div className="container">
        <h2>Лукбук Primavera 2026</h2>
        <p>
          Сбалансировали традиции итальянской школы обувного дела и актуальный городской стиль.
          Каждая пара создается для уверенного шага в любом ритме дня.
        </p>
        <div className="collection__grid">
          {photos.map((item, i) => (
            <PixelCard key={i} label={item.label}>
              <img src={item.src} alt={item.label} />
            </PixelCard>
          ))}
        </div>
      </div>
    </section>
  );
}
