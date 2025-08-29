import { useMemo } from "react";

export default function Ex1() {
  const cartItems = [
    { id: 1, name: "H1", price: 10, quantity: 2 },
    { id: 2, name: "H2", price: 20, quantity: 1 },
    { id: 3, name: "H3", price: 15, quantity: 3 },
  ];

  const prices = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cartItems]);
  return (
    <div>
      <h2>Tổng hàng: {prices}</h2>
    </div>
  );
}
