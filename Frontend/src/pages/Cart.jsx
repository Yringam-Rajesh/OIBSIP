import { useCart } from "../hooks/useCart";
import { Link } from "react-router-dom";

export default function Cart() {
  const {
    items,
    increaseQty,
    decreaseQty,
    removeItem,
    clearCart,
    total,
  } = useCart();

  const deliveryCharge = items.length > 0 ? 50 : 0;
  const grandTotal = total + deliveryCharge;

  return (
    <div className="min-h-screen px-4 py-10 bg-slate-950 text-white">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-10">
          Your Cart 🛒
        </h1>

        {/* Empty Cart */}
        {items.length === 0 ? (
          <div className="card text-center py-14">
            <p className="text-2xl text-slate-300 mb-5">
              Your cart is empty
            </p>

            <Link to="/" className="btn-primary px-6 py-3">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className="space-y-5 mb-8">
              {items.map((item) => (
                <div
                  key={item._id}
                  className="card flex flex-col md:flex-row md:items-center gap-5 justify-between"
                >
                  {/* Image */}
                  <img
                    src={item.image || item.img}
                    alt={item.name}
                    className="w-full md:w-28 h-28 object-cover rounded-xl"
                  />

                  {/* Details */}
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold">
                      {item.name}
                    </h2>

                    <p className="text-amber-400 text-lg font-semibold mt-1">
                      ₹{item.price}
                    </p>
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => decreaseQty(item._id)}
                      className="btn-danger w-10 h-10 flex items-center justify-center"
                    >
                      −
                    </button>

                    <span className="text-xl font-bold w-8 text-center">
                      {item.qty}
                    </span>

                    <button
                      onClick={() => increaseQty(item._id)}
                      className="btn-primary w-10 h-10 flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>

                  {/* Item Total */}
                  <div className="text-right min-w-100px">
                    <p className="text-xl font-bold">
                      ₹{item.price * item.qty}
                    </p>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeItem(item._id)}
                    className="btn-danger"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="card mb-8">
              <h2 className="text-2xl font-bold mb-5">
                Order Summary
              </h2>

              <div className="space-y-3 text-lg">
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

            {/* Buttons */}
            <div className="grid md:grid-cols-3 gap-4">
              <Link
                to="/"
                className="btn-primary text-center py-3"
              >
                Continue Shopping
              </Link>

              <button
                onClick={clearCart}
                className="btn-danger py-3"
              >
                Clear Cart
              </button>

              <Link
                to="/checkout"
                className="btn-gold text-center py-3"
              >
                Checkout 💳
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}