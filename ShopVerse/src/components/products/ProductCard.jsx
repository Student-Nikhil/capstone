import { motion } from "framer-motion";
import {
  Heart,
  ShoppingCart,
  Star,
  Scale,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";

import { addToCart } from "../../redux/slices/cartSlice";
import { toggleWishlist } from "../../redux/slices/wishlistSlice";
import { toggleCompare } from "../../redux/slices/compareSlice";

import toast from "react-hot-toast";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const wishlistItems = useSelector(
    (state) => state.wishlist.items
  );

  const compareItems = useSelector(
    (state) => state.compare.items
  );

  const isWishlisted = wishlistItems.some(
    (item) => item.id === product.id
  );

  const isCompared = compareItems.some(
    (item) => item.id === product.id
  );

  const oldPrice = Math.round(product.price * 1.2);
  const currentPrice = Math.round(product.price);

  const discount = Math.round(
    ((oldPrice - currentPrice) / oldPrice) * 100
  );

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    toast.success("Product added to cart");
  };

  const handleWishlist = () => {
    dispatch(toggleWishlist(product));

    toast.success(
      isWishlisted
        ? "Removed from wishlist"
        : "Added to wishlist"
    );
  };

  const handleCompare = () => {
    if (
      !isCompared &&
      compareItems.length >= 4
    ) {
      toast.error(
        "You can compare only 4 products."
      );
      return;
    }

    dispatch(toggleCompare(product));

    toast.success(
      isCompared
        ? "Removed from Compare"
        : "Added to Compare"
    );
  };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="
        group
        overflow-hidden
        rounded-3xl
        border
        border-slate-200
        bg-white
        shadow-sm
        transition-all
        duration-300
        hover:shadow-2xl
      "
    >
      {/* Image */}

      <div className="relative overflow-hidden bg-slate-100">

        <span
          className="
            absolute
            left-4
            top-4
            z-20
            rounded-full
            bg-red-500
            px-3
            py-1
            text-xs
            font-semibold
            text-white
          "
        >
          -{discount}%
        </span>

        {/* Wishlist */}

        <button
          onClick={handleWishlist}
          className="
            absolute
            right-4
            top-4
            z-20
            rounded-full
            bg-white
            p-2
            shadow-md
            transition
            hover:scale-110
          "
        >
          <Heart
            size={20}
            className={`transition ${
              isWishlisted
                ? "fill-red-500 text-red-500"
                : "text-slate-600"
            }`}
          />
        </button>

        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.title}
            className="
              h-72
              w-full
              object-contain
              p-8
              transition
              duration-500
              group-hover:scale-110
            "
          />
        </Link>
      </div>

      {/* Content */}

      <div className="space-y-4 p-6">

        <span className="text-sm font-semibold capitalize text-blue-600">
          {product.category}
        </span>

        <Link to={`/product/${product.id}`}>
          <h3
            className="
              min-h-[60px]
              line-clamp-2
              text-xl
              font-bold
              text-slate-900
              transition
              hover:text-blue-600
            "
          >
            {product.title}
          </h3>
        </Link>

        {/* Rating */}

        <div className="flex items-center gap-2">

          <div className="flex items-center gap-1 text-yellow-500">
            <Star
              size={18}
              fill="currentColor"
            />

            <span className="font-semibold">
              {product.rating?.rate}
            </span>
          </div>

          <span className="text-sm text-slate-500">
            ({product.rating?.count} Reviews)
          </span>

        </div>

        {/* Price */}

        <div className="flex items-center gap-3">

          <span className="text-2xl font-bold text-slate-900">
            ₹{currentPrice}
          </span>

          <span className="text-slate-400 line-through">
            ₹{oldPrice}
          </span>

        </div>

        <p className="font-medium text-green-600">
          In Stock
        </p>

        {/* Buttons */}

        <div className="flex gap-3">

          <button
            onClick={handleAddToCart}
            className="
              flex-1
              rounded-xl
              bg-blue-600
              py-3
              font-semibold
              text-white
              transition
              hover:bg-blue-700
            "
          >
            <div className="flex items-center justify-center gap-2">
              <ShoppingCart size={20} />
              Add to Cart
            </div>
          </button>

          <Link
            to={`/product/${product.id}`}
            className="
              flex
              items-center
              justify-center
              rounded-xl
              border
              px-5
              transition
              hover:bg-slate-100
            "
          >
            View
          </Link>

        </div>

        {/* Compare Button */}

        <button
          onClick={handleCompare}
          className={`flex w-full items-center justify-center gap-2 rounded-xl py-3 font-semibold transition ${
            isCompared
              ? "bg-green-600 text-white hover:bg-green-700"
              : "border border-slate-300 hover:bg-slate-100"
          }`}
        >
          <Scale size={18} />

          {isCompared
            ? "Compared"
            : "Compare"}
        </button>

      </div>

    </motion.div>
  );
};

export default ProductCard;