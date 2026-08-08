import PaymentMethods from "./PaymentMethods";

const CheckoutForm = () => {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-sm">
      <h2 className="mb-8 text-2xl font-bold">
        Shipping Address
      </h2>

      <form className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <input
            type="text"
            placeholder="Full Name"
            className="rounded-xl border p-4 outline-none focus:border-blue-600"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="rounded-xl border p-4 outline-none focus:border-blue-600"
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <input
            type="tel"
            placeholder="Phone Number"
            className="rounded-xl border p-4 outline-none focus:border-blue-600"
          />

          <input
            type="text"
            placeholder="PIN Code"
            className="rounded-xl border p-4 outline-none focus:border-blue-600"
          />
        </div>

        <input
          type="text"
          placeholder="Street Address"
          className="w-full rounded-xl border p-4 outline-none focus:border-blue-600"
        />

        <div className="grid gap-6 md:grid-cols-2">
          <input
            type="text"
            placeholder="City"
            className="rounded-xl border p-4 outline-none focus:border-blue-600"
          />

          <input
            type="text"
            placeholder="State"
            className="rounded-xl border p-4 outline-none focus:border-blue-600"
          />
        </div>

        <PaymentMethods />
      </form>
    </div>
  );
};

export default CheckoutForm;