import { Home } from "lucide-react";

const AddressCard = () => {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-sm">
      <h2 className="mb-8 text-3xl font-bold">
        Saved Address
      </h2>

      <div className="flex gap-5">
        <Home
          size={42}
          className="text-blue-600"
        />

        <div>
          <h3 className="text-xl font-semibold">
            Home
          </h3>

          <p className="mt-3 leading-7 text-slate-600">
            ShopVerse User
            <br />
            123 MG Road
            <br />
            Mumbai, Maharashtra
            <br />
            India - 400001
            <br />
            Phone: +91 9876543210
          </p>
        </div>
      </div>
    </div>
  );
};

export default AddressCard;