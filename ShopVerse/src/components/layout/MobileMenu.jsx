import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSelector } from "react-redux";

const MobileMenu = () => {
  const [open, setOpen] = useState(false);

  const { isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const closeMenu = () => setOpen(false);

  return (
    <>
      {/* Hamburger Button */}

      <button
        onClick={() => setOpen(!open)}
        className="lg:hidden"
      >
        {open ? (
          <X size={28} />
        ) : (
          <Menu size={28} />
        )}
      </button>

      {/* Mobile Drawer */}

      <AnimatePresence>

        {open && (

          <>
            {/* Backdrop */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 z-40 bg-black/40 lg:hidden"
            />

            {/* Drawer */}

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3 }}
              className="
                fixed
                top-0
                right-0
                z-50
                flex
                h-full
                w-72
                flex-col
                bg-slate-900
                shadow-2xl
                lg:hidden
              "
            >
              {/* Header */}

              <div className="flex items-center justify-between border-b border-slate-700 p-6">

                <h2 className="text-2xl font-bold text-blue-600">
                  ShopVerse
                </h2>

                <button onClick={closeMenu} className="text-white">
                  <X size={28} />
                </button>

              </div>

              {/* Links */}

              <nav className="flex flex-col gap-2 p-6 text-slate-100">

                <Link
                  to="/"
                  onClick={closeMenu}
                  className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 hover:bg-blue-600"
                >
                  Home
                </Link>

                <Link
                  to="/shop"
                  onClick={closeMenu}
                  className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 hover:bg-blue-600"
                >
                  Shop
                </Link>

                <Link
                  to="/cart"
                  onClick={closeMenu}
                  className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 hover:bg-blue-600"
                >
                  Cart
                </Link>

                <Link
                  to="/wishlist"
                  onClick={closeMenu}
                  className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 hover:bg-blue-600"
                >
                  Wishlist
                </Link>

                <Link
                  to="/compare"
                  onClick={closeMenu}
                  className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 hover:bg-blue-600"
                >
                  Compare
                </Link>

                <Link
                  to="/orders"
                  onClick={closeMenu}
                  className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 hover:bg-blue-600"
                >
                  Orders
                </Link>

                {isAuthenticated ? (
                  <>
                    <Link
                      to="/profile"
                      onClick={closeMenu}
                      className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 hover:bg-blue-600"
                    >
                      My Profile
                    </Link>

                    <Link
                      to="/settings"
                      onClick={closeMenu}
                      className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 hover:bg-blue-600"
                    >
                      Settings
                    </Link>
                  </>
                ) : (
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="
                      mt-4
                      rounded-xl
                      bg-blue-600
                      px-4
                      py-3
                      text-center
                      font-semibold
                      text-white
                    "
                  >
                    Login
                  </Link>
                )}

              </nav>

            </motion.div>

          </>
        )}

      </AnimatePresence>
    </>
  );
};

export default MobileMenu;
