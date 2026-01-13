import React, { useContext, useMemo } from "react";
import { ShopContext } from "../context/ShopContext";

const CartTotal = () => {
  const { cartItems, products, currency } = useContext(ShopContext);

  // Calculate total price
  const subtotal = useMemo(() => {
    let total = 0;

    for (const productId in cartItems) {
      const product = products.find(
        (item) => item._id === productId
      );

      if (!product) continue;

      for (const size in cartItems[productId]) {
        const quantity = cartItems[productId][size];
        if (quantity > 0) {
          total += product.price * quantity;
        }
      }
    }

    return total;
  }, [cartItems, products]);

  return (
    <div className="border rounded-lg p-5 bg-gray-50">
      <h2 className="text-lg font-semibold mb-4">Cart Totals</h2>

      <div className="flex justify-between text-sm mb-2">
        <p>Subtotal</p>
        <p>
          {currency}
          {subtotal}.00
        </p>
      </div>

      <div className="flex justify-between text-sm mb-2">
        <p>Shipping</p>
        <p>Free</p>
      </div>

      <hr className="my-3" />

      <div className="flex justify-between text-base font-semibold">
        <p>Total</p>
        <p>
          {currency}
          {subtotal}.00
        </p>
      </div>

    </div>
  );
};

export default CartTotal;
