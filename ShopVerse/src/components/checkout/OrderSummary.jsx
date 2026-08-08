import { useSelector } from "react-redux";

const OrderSummary = () => {
  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = subtotal > 500 ? 0 : 99;

  const gst = subtotal * 0.18;

  const total = subtotal + shipping + gst;

  return (
    <div className="sticky top-28 rounded-3xl bg-white p-8 shadow-sm">
      <h2 className="mb-8 text-2xl font-bold">
        Order Summary
      </h2>

      <div className="space-y-5">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex justify-between"
          >
            <span>
              {item.quantity} × {item.title.slice(0, 18)}...
            </span>

            <span>
              ₹
              {Math.round(
                item.price * item.quantity
              )}
            </span>
          </div>
        ))}

        <hr />

        <div className="flex justify-between">
          <span>Subtotal</span>

          <span>₹{Math.round(subtotal)}</span>
        </div>

        <div className="flex justify-between">
          <span>Shipping</span>

          <span>
            {shipping === 0
              ? "FREE"
              : `₹${shipping}`}
          </span>
        </div>

        <div className="flex justify-between">
          <span>GST (18%)</span>

          <span>₹{Math.round(gst)}</span>
        </div>

        <hr />

        <div className="flex justify-between text-xl font-bold">
          <span>Total</span>

          <span>₹{Math.round(total)}</span>
        </div>

        <button
          className="
            mt-6
            w-full
            rounded-xl
            bg-blue-600
            py-4
            font-semibold
            text-white
            transition
            hover:bg-blue-700
          "
        >
          Place Order
        </button>
      </div>
    </div>
  );
};

export default OrderSummary;