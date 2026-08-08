import { useSelector } from "react-redux";

import ProductCard from "./ProductCard";

const RecentlyViewed = () => {
  const { items } = useSelector(
    (state) => state.recent
  );

  if (items.length === 0) {
    return null;
  }

  return (
    <section className="mt-20">

      <div className="mb-10">

        <h2 className="text-3xl font-bold text-slate-900">
          Recently Viewed
        </h2>

        <p className="mt-2 text-slate-500">
          Continue exploring products you've recently viewed.
        </p>

      </div>

      <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">

        {items.map((product) => (

          <ProductCard
            key={product.id}
            product={product}
          />

        ))}

      </div>

    </section>
  );
};

export default RecentlyViewed;