const ShopToolbar = () => {
  return (
    <div className="mb-10 flex items-center justify-between rounded-2xl bg-white p-6 shadow">
      <h2 className="text-xl font-bold">
        All Products
      </h2>

      <select className="rounded-xl border px-4 py-2">
        <option>Newest</option>
        <option>Price Low → High</option>
        <option>Price High → Low</option>
      </select>
    </div>
  );
};

export default ShopToolbar;