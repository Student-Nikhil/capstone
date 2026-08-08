import { useSelector } from "react-redux";

import ProductCard from "./ProductCard";

const RelatedProducts = ({
  productId,
  category,
}) => {
  const { items } = useSelector(
    (state) => state.products
  );

  const relatedProducts = items
    .filter(
      (product) =>
        product.category === category &&
        product.id !== productId
    )
    .slice(0, 4);

  if (relatedProducts.length === 0) {
    return null;
  }

  return (
    <section className="mt-20">

      <div className="mb-10">

        <h2 className="text-3xl font-bold text-slate-900">
          You May Also Like
        </h2>

        <p className="mt-2 text-slate-500">
          Similar products you might love.
        </p>

      </div>

      <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">

        {relatedProducts.map((product) => (

          <ProductCard
            key={product.id}
            product={product}
          />

        ))}

      </div>

    </section>
  );
};

export default RelatedProducts;