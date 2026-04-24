import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EditorialSection from './components/EditorialSection';
import CinematicBanner from './components/CinematicBanner';
import ProductCollection from './components/ProductCollection';
import Footer from './components/Footer';

const NEW_ARRIVALS = [
  {
    id: 1,
    name: "Météorites Silver Ring",
    price: "$145.00",
    category: "Rings",
    image: "https://images.unsplash.com/photo-1605100804763-047af5fef258?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    name: "Riviera Pearl Necklace",
    price: "$290.00",
    category: "Necklaces",
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    name: "Ete Indien Hoop Earrings",
    price: "$180.00",
    category: "Earrings",
    image: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    name: "Soleil Cuff Bracelet",
    price: "$220.00",
    category: "Bracelets",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800"
  }
];

export default function App() {
  return (
    <main className="min-h-screen relative">
      <Navbar />
      
      <Hero />

      <EditorialSection 
        title="Mediterranean Riviera Elegance"
        subtitle="Heritage & Design"
        description="Every piece of jewelry we create tells a story of sun-drenched afternoons on the French Riviera. Our craftsmanship combines timeless Mediterranean traditions with modern playful luxury."
        image="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=1200"
      />

      <ProductCollection products={NEW_ARRIVALS} />

      <CinematicBanner 
        image="https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&q=80&w=2000"
      />

      <EditorialSection 
        reverse
        title="Playful Luxury for the Modern Muse"
        subtitle="The Aesthetic"
        description="We believe luxury should be effortless. From iconic necklaces to limited-edition cocktail rings, our collections are designed to be worn day and night, reflecting the dynamic spirit of the Côte d'Azur."
        image="https://images.unsplash.com/photo-1573408302185-06ff27e28c0a?auto=format&fit=crop&q=80&w=1200"
      />

      <section className="bg-brand-pink py-24 px-6 lg:px-24">
        <div className="max-w-4xl mx-auto text-center">
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-neutral-400 block mb-6">Our Philosophy</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-12 italic tracking-tight leading-tight">
            "Jewelry is more than adornment; it's a celebration of <span className="text-brand-orange">your inner light</span>."
          </h2>
          <div className="w-16 h-[1px] bg-neutral-300 mx-auto" />
        </div>
      </section>

      <Footer />
    </main>
  );
}

