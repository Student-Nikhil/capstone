import {
  Heart,
  ShoppingCart,
  Bell,
  User,
  Package,
} from "lucide-react";

import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

import Logo from "./Logo";
import NavLinks from "./NavLinks";
import SearchBar from "./SearchBar";
import MobileMenu from "./MobileMenu";
import Container from "../common/Container";

const Navbar = () => {
  const { isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const cartItems = useSelector((state) =>
    Array.isArray(state.cart?.items)
      ? state.cart.items
      : []
  );

  const wishlistItems = useSelector((state) =>
    Array.isArray(state.wishlist?.items)
      ? state.wishlist.items
      : []
  );

  const totalQuantity = cartItems.reduce(
    (total, item) => total + (item.quantity || 0),
    0
  );

  return (
    <header
      className="
        fixed
        top-0
        left-0
        right-0
        z-50
        border-b
        border-slate-200
        bg-white/80
        backdrop-blur-xl
        shadow-sm
      "
    >
      <Container>
        <div className="grid h-20 grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_2fr_1fr]">

          {/* Logo */}

          <div className="justify-self-start">
            <Logo />
          </div>

          {/* Desktop Navigation */}

          <div className="hidden justify-self-center lg:block">
            <NavLinks />
          </div>

          {/* Right Side */}

          <div className="flex items-center justify-self-end gap-4">

            {/* Desktop Search */}

            <div className="hidden lg:block">
              <SearchBar />
            </div>

            {/* Desktop Wishlist */}

            <Link
              to="/wishlist"
              className="relative hidden transition hover:text-red-500 lg:block"
            >
              <Heart size={22} />

              {wishlistItems.length > 0 && (
                <span
                  className="
                    absolute
                    -right-2
                    -top-2
                    flex
                    h-5
                    w-5
                    items-center
                    justify-center
                    rounded-full
                    bg-red-500
                    text-xs
                    font-bold
                    text-white
                  "
                >
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            {/* Desktop Cart */}

            <Link
              to="/cart"
              className="relative hidden transition hover:text-blue-600 lg:block"
            >
              <ShoppingCart size={22} />

              {totalQuantity > 0 && (
                <span
                  className="
                    absolute
                    -right-2
                    -top-2
                    flex
                    h-5
                    w-5
                    items-center
                    justify-center
                    rounded-full
                    bg-blue-600
                    text-xs
                    font-bold
                    text-white
                  "
                >
                  {totalQuantity}
                </span>
              )}
            </Link>

            {/* Desktop Orders */}

            <Link
              to="/orders"
              title="My Orders"
              className="hidden transition hover:text-green-600 lg:block"
            >
              <Package size={22} />
            </Link>

            {/* Desktop Notifications */}

            <button className="hidden transition hover:text-blue-600 lg:block">
              <Bell size={22} />
            </button>

            {/* Desktop Login/Profile */}

            {isAuthenticated ? (
              <Link
                to="/profile"
                className="
                  hidden
                  lg:flex
                  items-center
                  gap-2
                  rounded-full
                  bg-blue-600
                  px-5
                  py-2.5
                  text-white
                  transition
                  hover:bg-blue-700
                "
              >
                <User size={18} />
                Profile
              </Link>
            ) : (
              <Link
                to="/login"
                className="
                  hidden
                  lg:flex
                  items-center
                  gap-2
                  rounded-full
                  bg-blue-600
                  px-5
                  py-2.5
                  text-white
                  transition
                  hover:bg-blue-700
                "
              >
                <User size={18} />
                Login
              </Link>
            )}

            {/* Mobile Hamburger */}

            <MobileMenu />

          </div>

        </div>
      </Container>
    </header>
  );
};

export default Navbar;