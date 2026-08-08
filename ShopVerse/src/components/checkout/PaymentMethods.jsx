const PaymentMethods = () => {
  return (
    <div className="mt-10">
      <h2 className="mb-6 text-2xl font-bold">
        Payment Method
      </h2>

      <div className="space-y-4">
        <label className="flex cursor-pointer items-center gap-3 rounded-xl border p-4 hover:border-blue-600">
          <input
            type="radio"
            name="payment"
            defaultChecked
          />
          Cash on Delivery
        </label>

        <label className="flex cursor-pointer items-center gap-3 rounded-xl border p-4 hover:border-blue-600">
          <input
            type="radio"
            name="payment"
          />
          UPI Payment
        </label>

        <label className="flex cursor-pointer items-center gap-3 rounded-xl border p-4 hover:border-blue-600">
          <input
            type="radio"
            name="payment"
          />
          Credit / Debit Card
        </label>
      </div>
    </div>
  );
};

export default PaymentMethods;