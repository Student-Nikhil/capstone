import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import {
  Star,
  Heart,
  ShoppingCart,
  Truck,
  ShieldCheck,
  RotateCcw,
} from "lucide-react";

import toast from "react-hot-toast";

import Container from "../../components/common/Container";

import { fetchProducts } from "../../redux/slices/productSlice";
import { addToCart } from "../../redux/slices/cartSlice";
import { toggleWishlist } from "../../redux/slices/wishlistSlice";

import ReviewSection from "../../components/products/ReviewSection";
import RelatedProducts from "../../components/products/RelatedProducts";
import ProductImageGallery from "../../components/products/ProductImageGallery";
import RecentlyViewed from "../../components/products/RecentlyViewed";

import { addRecent } from "../../redux/slices/recentSlice";

const ProductDetails = () => {
  const { id } = useParams();

  const dispatch = useDispatch();

  const { items, loading } = useSelector(
    (state) => state.products
  );

  const wishlistItems = useSelector(
    (state) => state.wishlist.items
  );

  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, items.length]);

  const product = items.find(
    (item) => item.id === Number(id)
  );

  useEffect(() => {
    if (product) {
      dispatch(addRecent(product));
    }
  }, [dispatch, product]);

  if (loading) {
    return (
      <div className="py-40 text-center text-2xl font-bold">
        Loading Product...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="py-40 text-center">
        <h1 className="text-3xl font-bold">
          Product Not Found
        </h1>

        <Link
          to="/shop"
          className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 text-white"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const oldPrice = Math.round(product.price * 1.25);

  const discount = Math.round(
    ((oldPrice - product.price) / oldPrice) * 100
  );

  const isWishlisted = wishlistItems.some(
    (item) => item.id === product.id
  );

  const [quantity, setQuantity] = useState(1);

  const increaseProductQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const decreaseProductQuantity = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleCart = () => {
    dispatch(
      addToCart({
        ...product,
        quantity,
      })
    );

    toast.success(
      `${quantity} item${quantity > 1 ? "s" : ""} added to cart`
    );
  };

  const handleWishlist = () => {
    dispatch(toggleWishlist(product));

    toast.success(
      isWishlisted
        ? "Removed from Wishlist"
        : "Added to Wishlist"
    );
  };

  return (
    <section className="bg-slate-50 py-16">
      <Container>

        <div className="grid gap-14 lg:grid-cols-2">

          <ProductImageGallery product={product} />

          <div>

            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
              {product.category}
            </span>

            <h1 className="mt-6 text-4xl font-bold">
              {product.title}
            </h1>

            <div className="mt-5 flex items-center gap-3">

              <div className="flex items-center gap-1 text-yellow-500">

                <Star
                  fill="currentColor"
                  size={20}
                />

                <span className="font-semibold">
                  {product.rating.rate}
                </span>

              </div>

              <span className="text-slate-500">
                ({product.rating.count} Reviews)
              </span>

            </div>

            <div className="mt-8 flex items-center gap-5">

              <h2 className="text-5xl font-bold text-blue-600">
                ₹{Math.round(product.price)}
              </h2>

              <span className="text-2xl line-through text-slate-400">
                ₹{oldPrice}
              </span>

              <span className="rounded-full bg-red-500 px-4 py-2 text-white">
                {discount}% OFF
              </span>

            </div>

            <p className="mt-8 leading-8 text-slate-600">
              {product.description}
            </p>

            <div className="mt-10 space-y-4">

              <div className="flex items-center gap-3">
                <Truck className="text-green-600" />
                Free Delivery
              </div>

              <div className="flex items-center gap-3">
                <RotateCcw className="text-blue-600" />
                7 Days Return
              </div>

              <div className="flex items-center gap-3">
                <ShieldCheck className="text-purple-600" />
                Secure Payments
              </div>

            </div>

            <div className="mt-10">

              <h3 className="mb-4 text-lg font-semibold">
                Quantity
              </h3>

              <div className="flex w-fit items-center overflow-hidden rounded-xl border">

                <button
                  onClick={decreaseProductQuantity}
                  className="px-5 py-3 text-xl font-bold hover:bg-slate-100"
                >
                  −
                </button>

                <div className="min-w-[70px] border-x py-3 text-center text-lg font-bold">
                  {quantity}
                </div>

                <button
                  onClick={increaseProductQuantity}
                  className="px-5 py-3 text-xl font-bold hover:bg-slate-100"
                >
                  +
                </button>

              </div>

            </div>

            <div className="mt-12 flex flex-wrap gap-4">

              <button
                onClick={handleCart}
                className="flex items-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white hover:bg-blue-700"
              >
                <ShoppingCart />
                Add to Cart
              </button>

              <button
                onClick={handleWishlist}
                className={`flex items-center gap-3 rounded-xl border px-8 py-4 font-semibold ${
                  isWishlisted
                    ? "bg-red-500 text-white"
                    : "hover:bg-slate-100"
                }`}
              >
                <Heart />
                {isWishlisted ? "Wishlisted" : "Wishlist"}
              </button>

              <Link
                to="/checkout"
                onClick={() =>
                  dispatch(
                    addToCart({
                      ...product,
                      quantity,
                    })
                  )
                }
                className="rounded-xl bg-purple-600 px-8 py-4 font-semibold text-white transition-colors hover:bg-purple-700"
              >
                Buy Now
              </Link>

            </div>

          </div>

        </div>

        <ReviewSection productId={product.id} />

        <RelatedProducts
          productId={product.id}
          category={product.category}
        />

        <RecentlyViewed />

      </Container>
    </section>
  );
};

export default ProductDetails;
