import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Tag, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

import {
  applyCoupon,
  removeCoupon,
} from "../../redux/slices/couponSlice";

const CouponBox = () => {
  const dispatch = useDispatch();

  const {
    appliedCoupon,
    error,
  } = useSelector((state) => state.coupon);

  const [coupon, setCoupon] = useState("");

  const handleApply = () => {
    if (!coupon.trim()) {
      toast.error("Enter a coupon code");
      return;
    }

    dispatch(applyCoupon(coupon));

    if (
      ["SHOP10", "SHOP20", "WELCOME100", "FREESHIP"].includes(
        coupon.trim().toUpperCase()
      )
    ) {
      toast.success("Coupon Applied");
      setCoupon("");
    } else {
      toast.error("Invalid Coupon");
    }
  };

  const handleRemove = () => {
    dispatch(removeCoupon());
    toast.success("Coupon Removed");
  };

  return (
    <div className="rounded-3xl bg-white p-8 shadow-sm">

      <div className="mb-6 flex items-center gap-3">

        <Tag
          className="text-blue-600"
          size={24}
        />

        <h2 className="text-2xl font-bold">
          Apply Coupon
        </h2>

      </div>

      {!appliedCoupon ? (

        <>
          <div className="flex flex-col gap-4 sm:flex-row">

            <input
              type="text"
              placeholder="Enter coupon code"
              value={coupon}
              onChange={(e) =>
                setCoupon(e.target.value.toUpperCase())
              }
              className="
                flex-1
                rounded-xl
                border
                border-slate-300
                px-4
                py-3
                outline-none
                transition
                focus:border-blue-600
              "
            />

            <button
              onClick={handleApply}
              className="
                rounded-xl
                bg-blue-600
                px-8
                py-3
                font-semibold
                text-white
                transition
                hover:bg-blue-700
              "
            >
              Apply
            </button>

          </div>

          {error && (
            <p className="mt-4 text-sm font-medium text-red-500">
              {error}
            </p>
          )}

          <div className="mt-6 rounded-2xl bg-slate-50 p-5">

            <h3 className="mb-3 font-semibold">
              Available Coupons
            </h3>

            <div className="space-y-2 text-sm text-slate-600">

              <p>
                <strong>SHOP10</strong> — 10% OFF
              </p>

              <p>
                <strong>SHOP20</strong> — 20% OFF
              </p>

              <p>
                <strong>WELCOME100</strong> — ₹100 OFF
              </p>

              <p>
                <strong>FREESHIP</strong> — Free Shipping
              </p>

            </div>

          </div>
        </>

      ) : (

        <div
          className="
            rounded-2xl
            border
            border-green-300
            bg-green-50
            p-5
          "
        >

          <div className="flex items-center justify-between">

            <div>

              <h3 className="font-bold text-green-700">
                {appliedCoupon.code}
              </h3>

              <p className="mt-1 text-sm text-green-600">
                Coupon applied successfully
              </p>

            </div>

            <button
              onClick={handleRemove}
              className="
                rounded-lg
                p-2
                transition
                hover:bg-green-100
              "
            >
              <Trash2
                size={20}
                className="text-red-500"
              />
            </button>

          </div>

        </div>

      )}

    </div>
  );
};

export default CouponBox;