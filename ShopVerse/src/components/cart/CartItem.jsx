import { Minus, Plus, Trash2 } from "lucide-react";
import { useDispatch } from "react-redux";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../../redux/slices/cartSlice";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <div className="flex flex-col gap-6 rounded-3xl border bg-white p-6 shadow-sm md:flex-row md:items-center">
      {/* Image */}

      <div className="flex justify-center">
        <img
          src={item.image}
          alt={item.title}
          className="h-36 w-36 object-contain"
        />
      </div>

      {/* Details */}

      <div className="flex-1 space-y-3">
        <h2 className="text-xl font-bold text-slate-900">
          {item.title}
        </h2>

        <p className="capitalize text-blue-600">
          {item.category}
        </p>

        <p className="text-2xl font-bold">
          ₹{Math.round(item.price)}
        </p>

        {/* Quantity */}

        <div className="flex items-center gap-3">
          <button
            onClick={() =>
              dispatch(decreaseQuantity(item.id))
            }
            className="rounded-lg border p-2 hover:bg-slate-100"
          >
            <Minus size={18} />
          </button>

          <span className="text-lg font-semibold">
            {item.quantity}
          </span>

          <button
            onClick={() =>
              dispatch(increaseQuantity(item.id))
            }
            className="rounded-lg border p-2 hover:bg-slate-100"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>

      {/* Remove */}

      <button
        onClick={() =>
          dispatch(removeFromCart(item.id))
        }
        className="flex items-center gap-2 rounded-xl bg-red-500 px-5 py-3 text-white transition hover:bg-red-600"
      >
        <Trash2 size={18} />
        Remove
      </button>
    </div>
  );
};

export default CartItem;