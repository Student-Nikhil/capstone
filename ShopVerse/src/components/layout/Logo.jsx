import { ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <Link
      to="/"
      className="flex items-center gap-3"
    >
      <div
        className="
        w-12
        h-12
        rounded-xl
        bg-blue-600
        flex
        items-center
        justify-center
        shadow-lg
      "
      >
        <ShoppingBag
          className="text-white"
          size={22}
        />
      </div>

      <div>
        <h1 className="text-4xl font-black leading-none">
          Shop
          <span className="text-blue-600">
            Verse
          </span>
        </h1>

        <p className="text-sm text-gray-500">
          Premium Shopping
        </p>
      </div>
    </Link>
  );
};

export default Logo;