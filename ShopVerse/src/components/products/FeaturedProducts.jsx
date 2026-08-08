import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import Container from "../common/Container";
import SectionTitle from "../ui/SectionTitle";
import ProductGrid from "./ProductGrid";
import ProductCardSkeleton from "../skeleton/ProductCardSkeleton";

import { fetchProducts } from "../../redux/slices/productSlice";

const FeaturedProducts = () => {
  const dispatch = useDispatch();

  const {
    items = [],
    loading,
    error,
  } = useSelector((state) => state.products);

  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, items.length]);

  return (
    <section className="bg-slate-50 py-24">
      <Container>
        <SectionTitle
          badge="Featured Collection"
          title="Featured Products"
          subtitle="Explore our latest products from Fake Store API."
        />

        {loading ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))}
          </div>
        ) : error ? (
          <h2 className="py-20 text-center text-red-600">
            {error}
          </h2>
        ) : (
          <ProductGrid products={items.slice(0, 6)} />
        )}
      </Container>
    </section>
  );
};

export default FeaturedProducts;