import { useEffect, useState } from "react";
import { useCart } from "../hooks/useCart";
import { Link } from "react-router-dom";
import { getPizzas } from "../services/pizzaService";

export default function Home() {
  const { addToCart } = useCart();

  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadPizzas();
  }, []);

  const loadPizzas = async () => {
    try {
      setLoading(true);

      const { data } = await getPizzas();
      setPizzas(data);
    } catch (err) {
      setError("Unable to load pizzas");

      setPizzas([
  {
    _id: 1,
    name: "Margherita",
    price: 199,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700",
  },
  {
    _id: 2,
    name: "Veg Supreme",
    price: 299,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=700",
  },
  {
    _id: 3,
    name: "Cheese Burst",
    price: 349,
    image: "https://images.unsplash.com/photo-1601924582975-7e1b3f1b8c1f?w=700",
  },
]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center text-2xl">
        Loading Delicious Pizzas 🍕
      </div>
    );
  }

  return (
    <div className="px-6 py-10 fade-in">

      {/* Hero */}
      <div className="text-center mb-12">
        <h1 className="text-6xl font-black mb-4 text-white">
          Hot & Fresh Pizza 🍕
        </h1>

        <p className="text-slate-300 text-lg">
          Customize your dream pizza in minutes.
        </p>
      </div>

      {error && (
        <p className="text-center text-red-500 mb-5">{error}</p>
      )}

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {pizzas.map((pizza) => (
          <div
            key={pizza._id}
            className="card hover:scale-105 transition"
          >
            <img
            src={pizza.image}
            alt={pizza.name}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src =
                "https://images.unsplash.com/photo-1669895616443-5d21d5acc6e0?w=700";
            }}
            className="h-56 w-full object-cover rounded-2xl mb-4"
          />

            <h2 className="text-2xl font-bold mb-2">
              {pizza.name}
            </h2>

            <p className="text-amber-400 text-xl font-bold mb-4">
              ₹{pizza.price}
            </p>

            <button
              onClick={() => addToCart(pizza)}
              className="btn-danger w-full"
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>

      {/* Footer Buttons */}
      <div className="text-center mt-10 flex gap-4 justify-center flex-wrap">
        <Link to="/cart" className="btn-primary">
          View Cart 🛒
        </Link>

        <Link to="/customize" className="btn-gold">
          Build Custom Pizza
        </Link>
      </div>
    </div>
  );
}