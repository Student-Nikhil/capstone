import { useSelector } from "react-redux";

import ProductGrid from "../products/ProductGrid";

const ShopProducts = () => {
  const { products } = useSelector((state) => state.products);

  const filters = useSelector((state) => state.filters);

  let filteredProducts = [...products];

  // Search Filter
  if (filters.search) {
    filteredProducts = filteredProducts.filter((product) =>
      product.title
        .toLowerCase()
        .includes(filters.search.toLowerCase())
    );
  }

  return <ProductGrid products={filteredProducts} />;
};

export default ShopProducts;