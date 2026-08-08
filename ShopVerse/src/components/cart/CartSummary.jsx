import { Link } from "react-router-dom";

const CartSummary = ({
  totalItems,
  totalPrice,
}) => {
  const shipping = totalPrice > 500 ? 0 : 99;

  const tax = Math.round(totalPrice * 0.18);

  const grandTotal =
    totalPrice + shipping + tax;

  const isCartEmpty = totalItems === 0;

  return (
    <div className="sticky top-28 rounded-3xl border bg-white p-8 shadow-sm">
      <h2 className="mb-8 text-2xl font-bold">
        Order Summary
      </h2>

      <div className="space-y-5">
        <div className="flex justify-between">
          <span>Items</span>
          <span>{totalItems}</span>
        </div>

        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>₹{Math.round(totalPrice)}</span>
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
          <span>₹{tax}</span>
        </div>

        <hr />

        <div className="flex justify-between text-xl font-bold">
          <span>Total</span>

          <span>
            ₹{Math.round(grandTotal)}
          </span>
        </div>

        {isCartEmpty ? (
          <button
            disabled
            className="
              mt-6
              w-full
              cursor-not-allowed
              rounded-xl
              bg-slate-300
              py-4
              font-semibold
              text-slate-600
            "
          >
            Cart is Empty
          </button>
        ) : (
          <Link
            to="/checkout"
            className="
              mt-6
              flex
              w-full
              items-center
              justify-center
              rounded-xl
              bg-blue-600
              py-4
              font-semibold
              text-white
              transition
              hover:bg-blue-700
            "
          >
            Proceed to Checkout
          </Link>
        )}
      </div>
    </div>
  );
};

export default CartSummary;