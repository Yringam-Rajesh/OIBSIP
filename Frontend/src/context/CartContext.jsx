import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

/* IMPORTANT: export CartContext */
export const CartContext = createContext();

export function CartProvider({ children }) {
  /* Load cart from localStorage */
  const [items, setItems] = useState(() => {
    const saved =
      localStorage.getItem("cart");

    return saved
      ? JSON.parse(saved)
      : [];
  });

  /* Save cart on every change */
  useEffect(() => {
    localStorage.setItem(
      "cart",
      JSON.stringify(items)
    );
  }, [items]);

  /* Add item */
  const addToCart = (pizza) => {
    setItems((prev) => {
      const exists = prev.find(
        (item) =>
          item._id === pizza._id
      );

      if (exists) {
        return prev.map((item) =>
          item._id === pizza._id
            ? {
                ...item,
                qty:
                  item.qty + 1,
              }
            : item
        );
      }

      return [
        ...prev,
        {
          ...pizza,
          qty: 1,
        },
      ];
    });
  };

  /* Increase qty */
  const increaseQty = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item._id === id
          ? {
              ...item,
              qty:
                item.qty + 1,
            }
          : item
      )
    );
  };

  /* Decrease qty */
  const decreaseQty = (id) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item._id === id
            ? {
                ...item,
                qty:
                  item.qty - 1,
              }
            : item
        )
        .filter(
          (item) =>
            item.qty > 0
        )
    );
  };

  /* Remove item */
  const removeItem = (id) => {
    setItems((prev) =>
      prev.filter(
        (item) =>
          item._id !== id
      )
    );
  };

  /* Clear cart */
  const clearCart = () => {
    setItems([]);
  };

  /* Total price */
  const total = items.reduce(
    (sum, item) =>
      sum +
      Number(item.price) *
        item.qty,
    0
  );

  /* Total quantity */
  const count = items.reduce(
    (sum, item) =>
      sum + item.qty,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        increaseQty,
        decreaseQty,
        removeItem,
        clearCart,
        total,
        count,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

/* Hook */
export const useCart = () =>
  useContext(CartContext);