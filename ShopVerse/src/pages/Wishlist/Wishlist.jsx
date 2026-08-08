import { useSelector } from "react-redux";

import Container from "../../components/common/Container";
import ProductCard from "../../components/products/ProductCard";

const Wishlist = () => {
  const wishlistItems = useSelector(
    (state) => state.wishlist.items
  );

  return (
    <section className="min-h-screen bg-slate-50 pt-36 pb-20">
      <Container>

        {/* Header */}

        <div className="mb-12">

          <h1 className="text-4xl font-bold text-slate-900">
            My Wishlist
          </h1>

          <p className="mt-3 text-slate-500">
            Save your favourite products for later.
          </p>

        </div>

        {wishlistItems.length === 0 ? (

          <div
            className="
              rounded-3xl
              bg-white
              py-24
              text-center
              shadow-sm
            "
          >

            <h2 className="text-3xl font-bold">
              Your Wishlist is Empty ❤️
            </h2>

            <p className="mt-4 text-slate-500">
              Start adding products you love.
            </p>

          </div>

        ) : (

          <div
            className="
              grid
              gap-8
              sm:grid-cols-2
              lg:grid-cols-3
              xl:grid-cols-4
            "
          >

            {wishlistItems.map((product) => (

              <ProductCard
                key={product.id}
                product={product}
              />

            ))}

          </div>

        )}

      </Container>
    </section>
  );
};

export default Wishlist;