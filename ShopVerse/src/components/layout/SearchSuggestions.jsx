import { Star } from "lucide-react";
import { Link } from "react-router-dom";

const SearchSuggestions = ({
  products,
  search,
  onClose,
}) => {
  if (!search.trim()) return null;

  const filteredProducts = products
    .filter((product) =>
      product.title
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .slice(0, 6);

  if (filteredProducts.length === 0) {
    return (
      <div className="absolute top-full mt-3 w-full rounded-2xl border bg-white p-5 shadow-2xl">
        <p className="text-center text-slate-500">
          No products found
        </p>
      </div>
    );
  }

  return (
    <div
      className="
        absolute
        top-full
        mt-3
        w-full
        overflow-hidden
        rounded-2xl
        border
        bg-white
        shadow-2xl
        z-50
      "
    >
      {filteredProducts.map((product) => (
        <Link
          key={product.id}
          to={`/product/${product.id}`}
          onClick={onClose}
          className="
            flex
            items-center
            gap-4
            p-4
            transition
            hover:bg-slate-50
          "
        >
          <img
            src={product.image}
            alt={product.title}
            className="h-16 w-16 object-contain"
          />

          <div className="flex-1">

            <h3 className="line-clamp-1 font-semibold">
              {product.title}
            </h3>

            <div className="mt-1 flex items-center gap-3">

              <span className="font-bold text-blue-600">
                ₹{Math.round(product.price)}
              </span>

              <span className="flex items-center gap-1 text-yellow-500">
                <Star
                  size={15}
                  fill="currentColor"
                />
                {product.rating.rate}
              </span>

            </div>

          </div>

        </Link>
      ))}
    </div>
  );
};

export default SearchSuggestions;