import { useEffect, useState } from "react";
import {
  getAllOrders,
  updateOrder,
} from "../services/orderService";

const statusColors = {
  Pending: "text-yellow-400",
  Confirmed: "text-blue-400",
  "In Kitchen": "text-orange-400",
  Ready: "text-green-400",
  "Out for Delivery": "text-purple-400",
  Delivered: "text-green-500",
  Cancelled: "text-red-500",
};

export default function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] =
    useState(true);
  const [error, setError] =
    useState("");

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);

      const { data } =
        await getAllOrders();

      setOrders(data || []);
    } catch (error) {
      setError(
        "Failed to load orders"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate =
    async (id, status) => {
      try {
        await updateOrder(id, {
          status,
        });

        setOrders((prev) =>
          prev.map((item) =>
            item._id === id
              ? {
                  ...item,
                  status,
                }
              : item
          )
        );

        alert(
          "Order updated successfully ✅"
        );
      } catch (error) {
        alert(
          "Failed to update order"
        );
      }
    };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center text-2xl">
        Loading Orders...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white px-4 py-10">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <h1 className="text-4xl font-bold text-center mb-10">
          Manage Orders 📦
        </h1>

        {error && (
          <p className="text-center text-red-500 mb-6">
            {error}
          </p>
        )}

        {orders.length === 0 ? (
          <div className="card text-center py-14">
            No Orders Found
          </div>
        ) : (
          <div className="grid gap-6">
            {orders.map((order) => (
              <div
                key={order._id}
                className="card"
              >
                <div className="grid md:grid-cols-3 gap-5 items-center">

                  {/* Details */}
                  <div>
                    <h2 className="text-2xl font-bold">
                      Order #
                      {order._id?.slice(
                        -6
                      )}
                    </h2>

                    <p className="text-slate-400 text-sm mt-1">
                      ₹
                      {order.amount}
                    </p>

                    <p
                      className={`font-semibold mt-2 ${
                        statusColors[
                          order.status
                        ] ||
                        "text-slate-300"
                      }`}
                    >
                      {order.status}
                    </p>
                  </div>

                  {/* Pizza */}
                  <div className="text-sm space-y-1">
                    <p>
                      <strong>
                        Base:
                      </strong>{" "}
                      {
                        order.pizza
                          ?.base
                      }
                    </p>

                    <p>
                      <strong>
                        Sauce:
                      </strong>{" "}
                      {
                        order.pizza
                          ?.sauce
                      }
                    </p>

                    <p>
                      <strong>
                        Cheese:
                      </strong>{" "}
                      {
                        order.pizza
                          ?.cheese
                      }
                    </p>
                  </div>

                  {/* Update */}
                  <div>
                    <select
                      value={
                        order.status
                      }
                      onChange={(
                        e
                      ) =>
                        handleStatusUpdate(
                          order._id,
                          e.target
                            .value
                        )
                      }
                      className="input w-full"
                    >
                      <option>
                        Pending
                      </option>
                      <option>
                        Confirmed
                      </option>
                      <option>
                        In Kitchen
                      </option>
                      <option>
                        Ready
                      </option>
                      <option>
                        Out for Delivery
                      </option>
                      <option>
                        Delivered
                      </option>
                      <option>
                        Cancelled
                      </option>
                    </select>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}