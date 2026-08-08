import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import Container from "../../components/common/Container";
import CouponBox from "../../components/checkout/CouponBox";

const Checkout = () => {
  const navigate = useNavigate();

  const cartItems = useSelector((state) =>
    Array.isArray(state.cart?.items) ? state.cart.items : [],
  );

  const { appliedCoupon, discount, freeShipping } = useSelector(
    (state) => state.coupon,
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const shipping = freeShipping ? 0 : subtotal > 500 ? 0 : 99;

  const tax = Math.round(subtotal * 0.18);

  let discountAmount = 0;

  if (appliedCoupon) {
    if (appliedCoupon.type === "percentage") {
      discountAmount = Math.round((subtotal * discount) / 100);
    }

    if (appliedCoupon.type === "flat") {
      discountAmount = discount;
    }
  }

  const grandTotal = subtotal + shipping + tax - discountAmount;

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    payment: "cod",
    bank: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    navigate("/order-success");
  };

  return (
    <section className="min-h-screen bg-slate-50 pt-32 pb-20">
      <Container>
        <div className="mb-12">
          <h1 className="text-4xl font-bold">Checkout</h1>

          <p className="mt-3 text-slate-500">Complete your order securely.</p>
        </div>

        <div className="grid gap-10 lg:grid-cols-3">
          {/* LEFT */}

          <form onSubmit={handleSubmit} className="space-y-8 lg:col-span-2">
            {/* Shipping */}

            <div className="rounded-3xl bg-white p-8 shadow-sm">
              <h2 className="mb-6 text-2xl font-bold">Shipping Information</h2>

              <div className="grid gap-5 md:grid-cols-2">
                <input
                  name="fullName"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="rounded-xl border p-4"
                />

                <input
                  name="email"
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="rounded-xl border p-4"
                />

                <input
                  name="phone"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="rounded-xl border p-4"
                />

                <input
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  className="rounded-xl border p-4"
                />

                <input
                  name="state"
                  placeholder="State"
                  value={formData.state}
                  onChange={handleChange}
                  required
                  className="rounded-xl border p-4"
                />

                <input
                  name="pincode"
                  placeholder="Pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  required
                  className="rounded-xl border p-4"
                />
              </div>

              <textarea
                rows="4"
                name="address"
                placeholder="Full Address"
                value={formData.address}
                onChange={handleChange}
                required
                className="mt-5 w-full rounded-xl border p-4"
              />
            </div>

            {/* PAYMENT */}

            <div className="rounded-3xl bg-white p-8 shadow-sm">
              <h2 className="mb-6 text-2xl font-bold">Payment Method</h2>

              <div className="space-y-5">
                {/* COD */}

                <label
                  className={`flex cursor-pointer items-center justify-between rounded-2xl border p-5 transition ${
                    formData.payment === "cod"
                      ? "border-blue-600 bg-blue-50"
                      : "border-slate-200"
                  }`}
                >
                  <div>
                    <h3 className="font-semibold">💵 Cash on Delivery</h3>

                    <p className="text-sm text-slate-500">
                      Pay after receiving your order.
                    </p>
                  </div>

                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={formData.payment === "cod"}
                    onChange={handleChange}
                  />
                </label>

                {/* UPI */}

                <label
                  className={`flex cursor-pointer items-center justify-between rounded-2xl border p-5 transition ${
                    formData.payment === "upi"
                      ? "border-blue-600 bg-blue-50"
                      : "border-slate-200"
                  }`}
                >
                  <div>
                    <h3 className="font-semibold">🏦 UPI</h3>

                    <p className="text-sm text-slate-500">
                      Google Pay • PhonePe • Paytm
                    </p>
                  </div>

                  <input
                    type="radio"
                    name="payment"
                    value="upi"
                    checked={formData.payment === "upi"}
                    onChange={handleChange}
                  />
                </label>

                {/* CARD */}

                <label
                  className={`flex cursor-pointer items-center justify-between rounded-2xl border p-5 transition ${
                    formData.payment === "card"
                      ? "border-blue-600 bg-blue-50"
                      : "border-slate-200"
                  }`}
                >
                  <div>
                    <h3 className="font-semibold">💳 Credit / Debit Card</h3>

                    <p className="text-sm text-slate-500">
                      Visa • Mastercard • RuPay
                    </p>
                  </div>

                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={formData.payment === "card"}
                    onChange={handleChange}
                  />
                </label>

                {/* NET BANKING */}

                <label
                  className={`flex cursor-pointer items-center justify-between rounded-2xl border p-5 transition ${
                    formData.payment === "netbanking"
                      ? "border-blue-600 bg-blue-50"
                      : "border-slate-200"
                  }`}
                >
                  <div>
                    <h3 className="font-semibold">🏛️ Net Banking</h3>

                    <p className="text-sm text-slate-500">
                      SBI • HDFC • ICICI • Axis
                    </p>
                  </div>

                  <input
                    type="radio"
                    name="payment"
                    value="netbanking"
                    checked={formData.payment === "netbanking"}
                    onChange={handleChange}
                  />
                </label>
              </div>

              {formData.payment === "netbanking" && (
                <select
                  name="bank"
                  value={formData.bank}
                  onChange={handleChange}
                  className="mt-6 w-full rounded-xl border p-4"
                >
                  <option value="">Select Bank</option>
                  <option>SBI</option>
                  <option>HDFC Bank</option>
                  <option>ICICI Bank</option>
                  <option>Axis Bank</option>
                  <option>Kotak Mahindra</option>
                </select>
              )}
            </div>

            <CouponBox />

            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 py-4 text-lg font-semibold text-white transition hover:bg-blue-700"
            >
              Place Order
            </button>
          </form>

          {/* RIGHT */}

          <div className="sticky top-28 h-fit rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="mb-6 text-2xl font-bold">Order Summary</h2>

            {/* ORDER REVIEW */}

            <div className="mb-8">
              <h3 className="mb-4 text-lg font-semibold">Order Review</h3>

              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 border-b pb-4"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-14 w-14 object-contain"
                    />

                    <div className="flex-1">
                      <h4 className="line-clamp-1 font-medium">{item.title}</h4>

                      <p className="text-sm text-slate-500">
                        Qty: {item.quantity}
                      </p>
                    </div>

                    <span className="font-semibold">
                      ₹{Math.round(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <div className="flex justify-between">
                <span>Items</span>
                <span>{totalItems}</span>
              </div>

              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{Math.round(subtotal)}</span>
              </div>

              {appliedCoupon && (
                <div className="flex justify-between text-green-600">
                  <span>Coupon ({appliedCoupon.code})</span>

                  <span>-₹{discountAmount}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Shipping</span>

                <span
                  className={
                    shipping === 0 ? "font-semibold text-green-600" : ""
                  }
                >
                  {shipping === 0 ? "FREE" : `₹${shipping}`}
                </span>
              </div>

              <div className="flex justify-between">
                <span>GST (18%)</span>
                <span>₹{tax}</span>
              </div>

              <hr />

              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>
                <span>₹{Math.round(grandTotal)}</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Checkout;
