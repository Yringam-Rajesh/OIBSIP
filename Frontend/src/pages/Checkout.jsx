import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import api from "../services/api";
import { createOrder } from "../services/orderService";

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const nav = useNavigate();

  const [loading, setLoading] = useState(false);

  const deliveryCharge = items.length > 0 ? 50 : 0;
  const grandTotal = total + deliveryCharge;

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const payNow = async () => {
    if (items.length === 0) {
      alert("Cart is empty");
      return;
    }

    try {
      setLoading(true);

      const { data } = await api.post(
        "/payment/create-order",
        {
          amount: grandTotal,
        }
      );

      const options = {
        key: "rzp_test_Sd3Ll5XbQFXsmD",
        amount: data.amount,
        currency: "INR",
        name: "PizzaGo",
        description: "Pizza Payment",
        order_id: data.id,

        handler: async function () {
          try {
            for (const item of items) {
              await createOrder({
                pizza: {
                  base: item.base || item.name,
                  sauce: "Tomato",
                  cheese: "Mozzarella",
                  veggies: ["Onion"],
                },
                amount: item.price * item.qty,
              });
            }

            clearCart();
            alert("Payment Success ✅");
            nav("/orders");
          } catch (error) {
            alert("Order creation failed");
          }
        },

        prefill: {
          name: "Pizza Customer",
          email: "customer@example.com",
          contact: "9999999999",
        },

        theme: {
          color: "#f59e0b",
        },
      };

      const razor = new window.Razorpay(options);
      razor.open();
    } catch (error) {
      alert(
        error.response?.data?.msg ||
          "Payment failed"
      );
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-slate-950 text-white px-4 py-10">
        <div className="card max-w-xl mx-auto text-center py-14">
          <h2 className="text-3xl font-bold mb-4">
            Checkout
          </h2>

          <p className="text-slate-300 mb-6">
            Your cart is empty
          </p>

          <Link to="/" className="btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white px-4 py-10">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-4xl font-bold text-center mb-10">
          Checkout 💳
        </h1>

        {/* Summary */}
        <div className="card mb-8">
          <h2 className="text-2xl font-bold mb-5">
            Order Summary
          </h2>

          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item._id}
                className="flex justify-between border-b border-slate-700 pb-3"
              >
                <span>
                  {item.name} × {item.qty}
                </span>

                <span>
                  ₹{item.price * item.qty}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-3 text-lg">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{total}</span>
            </div>

            <div className="flex justify-between">
              <span>Delivery</span>
              <span>₹{deliveryCharge}</span>
            </div>

            <div className="border-t border-slate-700 pt-4 flex justify-between text-2xl font-bold text-amber-400">
              <span>Total</span>
              <span>₹{grandTotal}</span>
            </div>
          </div>
        </div>

        {/* Payment */}
        <button
          onClick={payNow}
          disabled={loading}
          className="btn-gold w-full py-4 text-lg"
        >
          {loading
            ? "Processing..."
            : "Pay with Razorpay 💳"}
        </button>

        <p className="text-center text-sm text-slate-400 mt-4">
          Secure payment powered by Razorpay
        </p>
      </div>
    </div>
  );
}