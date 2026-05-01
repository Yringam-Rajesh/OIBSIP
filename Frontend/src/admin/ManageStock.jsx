import { useEffect, useState } from "react";
import {
  getInventory,
  updateInventory,
} from "../services/adminService";

export default function ManageStock() {
  const [inventory, setInventory] =
    useState([]);
  const [loading, setLoading] =
    useState(true);
  const [saving, setSaving] =
    useState(false);
  const [error, setError] =
    useState("");

  useEffect(() => {
    loadInventory();
  }, []);

  const loadInventory = async () => {
    try {
      setLoading(true);

      const { data } =
        await getInventory();

      setInventory(data || []);
    } catch (error) {
      setError(
        "Failed to load inventory"
      );
    } finally {
      setLoading(false);
    }
  };

  const changeQty = (
    id,
    quantity
  ) => {
    setInventory((prev) =>
      prev.map((item) =>
        item._id === id
          ? {
              ...item,
              quantity:
                Number(
                  quantity
                ) || 0,
            }
          : item
      )
    );
  };

  const handleSave =
    async () => {
      try {
        setSaving(true);

        await updateInventory(
          inventory
        );

        alert(
          "Inventory updated successfully ✅"
        );
      } catch (error) {
        alert(
          "Failed to update inventory"
        );
      } finally {
        setSaving(false);
      }
    };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center text-2xl">
        Loading Inventory...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white px-4 py-10">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <h1 className="text-4xl font-bold text-center mb-3">
          Manage Inventory 🧀
        </h1>

        <p className="text-center text-slate-400 mb-10">
          Update stock for pizza
          ingredients
        </p>

        {error && (
          <p className="text-center text-red-500 mb-6">
            {error}
          </p>
        )}

        {inventory.length === 0 ? (
          <div className="card text-center py-14">
            No inventory items
            found
          </div>
        ) : (
          <>
            <div className="grid gap-5 mb-8">
              {inventory.map(
                (item) => (
                  <div
                    key={
                      item._id
                    }
                    className="card flex flex-col md:flex-row md:items-center md:justify-between gap-4"
                  >
                    {/* Left */}
                    <div>
                      <h2 className="text-2xl font-bold">
                        {
                          item.name
                        }
                      </h2>

                      <p className="text-slate-400 text-sm mt-1">
                        Current
                        Stock:{" "}
                        {
                          item.quantity
                        }
                      </p>
                    </div>

                    {/* Input */}
                    <div className="flex items-center gap-3">
                      <span>
                        Qty:
                      </span>

                      <input
                        type="number"
                        min="0"
                        value={
                          item.quantity
                        }
                        onChange={(
                          e
                        ) =>
                          changeQty(
                            item._id,
                            e
                              .target
                              .value
                          )
                        }
                        className="input w-28"
                      />
                    </div>
                  </div>
                )
              )}
            </div>

            {/* Save */}
            <button
              onClick={
                handleSave
              }
              disabled={
                saving
              }
              className="btn-gold w-full py-4 text-lg"
            >
              {saving
                ? "Saving..."
                : "Save Changes 💾"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}