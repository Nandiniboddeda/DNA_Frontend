import { useState } from "react";

const cards = [
  {
    id: 1,
    title: "Business Consultancy",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80&grayscale",
  },
  {
    id: 2,
    title: "Turnaround Consulting",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&q=80&grayscale",
  },
  {
    id: 3,
    title: "Bonds & Commodities",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80&grayscale",
  },
];

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Lato:wght@300;400&display=swap');

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    background: #f0eef5;
    font-family: 'Lato', sans-serif;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px 20px;
  }

  .section {
    width: 100%;
    max-width: 1200px;
    display: flex;
    gap: 28px;
    justify-content: center;
    align-items: flex-end;
    flex-wrap: wrap;
  }

  .card {
    position: relative;
    width: 340px;
    height: 560px;
    border-radius: 16px;
    overflow: hidden;
    cursor: pointer;
    flex-shrink: 0;
    transform: translateY(0px);
    transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.45s ease;
    box-shadow: 0 8px 30px rgba(100, 60, 160, 0.15);
  }

  .card:hover {
    transform: translateY(-24px);
    box-shadow: 0 24px 60px rgba(100, 60, 160, 0.28);
  }

  /* Grayscale image layer */
  .card-image {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: grayscale(100%);
    transition: filter 0.45s ease;
  }

  .card:hover .card-image {
    filter: grayscale(0%) saturate(0.4) sepia(0.3) hue-rotate(220deg) brightness(0.75);
  }

  /* Purple overlay on hover */
  .card-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(160deg, rgba(120, 60, 200, 0.6) 0%, rgba(80, 30, 150, 0.75) 100%);
    opacity: 0;
    transition: opacity 0.45s ease;
  }

  .card:hover .card-overlay {
    opacity: 1;
  }

  /* Content panel */
  .card-content {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, #7c3aed 0%, #5b21b6 100%);
    border-radius: 14px;
    padding: 28px 28px 26px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    transition: top 0.45s cubic-bezier(0.34, 1.2, 0.64, 1), bottom 0.45s ease;
    top: 50%;
  }

  .card:hover .card-content {
    top: 0;
    bottom: auto;
    border-radius: 14px 14px 14px 14px;
  }

  /* Decorative diamond pattern inside panel */
  .card-content::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background-image: 
      repeating-linear-gradient(
        45deg,
        rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1px,
        transparent 1px, transparent 20px
      ),
      repeating-linear-gradient(
        -45deg,
        rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1px,
        transparent 1px, transparent 20px
      );
    pointer-events: none;
  }

  .card-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.55rem;
    font-weight: 700;
    color: #fff;
    line-height: 1.2;
    position: relative;
    z-index: 1;
  }

  .card-desc {
    font-size: 0.875rem;
    color: rgba(255, 255, 255, 0.82);
    line-height: 1.6;
    font-weight: 300;
    position: relative;
    z-index: 1;
  }

  .card-btn {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: 1.5px solid rgba(255,255,255,0.5);
    background: transparent;
    color: #fff;
    font-size: 1.1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    position: relative;
    z-index: 1;
    margin-top: 4px;
    transition: background 0.25s, border-color 0.25s;
  }

  .card-btn:hover {
    background: rgba(255,255,255,0.18);
    border-color: rgba(255,255,255,0.9);
  }

  /* Mobile responsive */
  @media (max-width: 768px) {
    .section {
      gap: 20px;
    }

    .card {
      width: 300px;
      height: 490px;
    }

    .card-title {
      font-size: 1.3rem;
    }
  }

  @media (max-width: 520px) {
    .section {
      flex-direction: column;
      align-items: center;
      gap: 16px;
    }

    .card {
      width: 100%;
      max-width: 360px;
      height: 460px;
    }
  }
`;

export default function ServiceCards() {
  const [hovered, setHovered] = useState(null);

  return (
    <>
      <style>{styles}</style>
      <div className="section">
        {cards.map((card) => (
          <div
            key={card.id}
            className="card"
            onMouseEnter={() => setHovered(card.id)}
            onMouseLeave={() => setHovered(null)}
          >
            <img
              src={card.image}
              alt={card.title}
              className="card-image"
              draggable={false}
            />
            <div className="card-overlay" />
            <div className="card-content">
              <h3 className="card-title">{card.title}</h3>
              <p className="card-desc">{card.description}</p>
              <button className="card-btn">›</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
