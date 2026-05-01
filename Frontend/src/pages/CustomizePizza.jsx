import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createOrder } from "../services/orderService";

const basePrices = {
  Thin: 299,
  "Cheese Burst": 399,
  "Stuffed Crust": 449,
};

export default function CustomizePizza() {
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);

  const [pizza, setPizza] = useState({
    base: "Thin",
    sauce: "Tomato",
    cheese: "Mozzarella",
    veggies: "Onion",
    price: 299,
  });

  const updatePizza = (field, value) => {
    const updated = {
      ...pizza,
      [field]: value,
    };

    if (field === "base") {
      updated.price = basePrices[value];
    }

    setPizza(updated);
  };

  const placeOrder = async () => {
    try {
      setLoading(true);

      await createOrder({
        pizza,
        amount: pizza.price,
      });

      alert("🍕 Order Placed Successfully");
      nav("/orders");
    } catch (error) {
      alert(
        error.response?.data?.msg ||
          "Failed to place order"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white px-4 py-10">
      <div className="card max-w-2xl mx-auto">

        {/* Heading */}
        <h1 className="text-4xl font-bold text-center text-amber-400 mb-8">
          Build Your Pizza 🍕
        </h1>

        <div className="space-y-5">

          {/* Base */}
          <div>
            <label className="block mb-2 font-semibold">
              Pizza Base
            </label>

            <select
              className="input w-full"
              value={pizza.base}
              onChange={(e) =>
                updatePizza("base", e.target.value)
              }
            >
              <option>Thin</option>
              <option>Cheese Burst</option>
              <option>Stuffed Crust</option>
            </select>
          </div>

          {/* Sauce */}
          <div>
            <label className="block mb-2 font-semibold">
              Sauce
            </label>

            <select
              className="input w-full"
              value={pizza.sauce}
              onChange={(e) =>
                updatePizza("sauce", e.target.value)
              }
            >
              <option>Tomato</option>
              <option>Spicy</option>
              <option>Garlic</option>
              <option>BBQ</option>
            </select>
          </div>

          {/* Cheese */}
          <div>
            <label className="block mb-2 font-semibold">
              Cheese
            </label>

            <select
              className="input w-full"
              value={pizza.cheese}
              onChange={(e) =>
                updatePizza("cheese", e.target.value)
              }
            >
              <option>Mozzarella</option>
              <option>Cheddar</option>
              <option>Parmesan</option>
              <option>Feta</option>
            </select>
          </div>

          {/* Toppings */}
          <div>
            <label className="block mb-2 font-semibold">
              Toppings
            </label>

            <select
              className="input w-full"
              value={pizza.veggies}
              onChange={(e) =>
                updatePizza("veggies", e.target.value)
              }
            >
              <option>Onion</option>
              <option>Mushroom</option>
              <option>Capsicum</option>
              <option>Paneer</option>
              <option>Chicken</option>
            </select>
          </div>

          {/* Summary */}
          <div className="card bg-slate-900 mt-4">
            <h2 className="text-xl font-bold mb-3">
              Summary
            </h2>

            <p>Base: {pizza.base}</p>
            <p>Sauce: {pizza.sauce}</p>
            <p>Cheese: {pizza.cheese}</p>
            <p>Toppings: {pizza.veggies}</p>

            <p className="text-2xl font-bold text-amber-400 mt-4">
              ₹{pizza.price}
            </p>
          </div>

          {/* Button */}
          <button
            onClick={placeOrder}
            disabled={loading}
            className="btn-danger w-full py-4 text-lg"
          >
            {loading
              ? "Placing Order..."
              : `Place Order ₹${pizza.price}`}
          </button>
        </div>
      </div>
    </div>
  );
}