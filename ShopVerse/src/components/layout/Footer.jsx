import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

import { Mail, Send } from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../common/Container";

const Footer = () => {
  return (
    <footer className="mt-16 sm:mt-20 bg-slate-900 text-white">
      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}

          <div>
            <h2 className="text-3xl font-bold text-blue-400">
              ShopVerse
            </h2>

            <p className="mt-5 leading-7 text-slate-300">
              Your one-stop destination for premium fashion,
              electronics, accessories, and lifestyle products.
            </p>

            <div className="mt-6 flex gap-4">
              <a
                href="#"
                className="rounded-full bg-slate-800 p-3 transition hover:bg-blue-600"
              >
                <FaFacebookF size={18} />
              </a>

              <a
                href="#"
                className="rounded-full bg-slate-800 p-3 transition hover:bg-pink-600"
              >
                <FaInstagram size={18} />
              </a>

              <a
                href="#"
                className="rounded-full bg-slate-800 p-3 transition hover:bg-sky-500"
              >
                <FaTwitter size={18} />
              </a>

              <a
                href="#"
                className="rounded-full bg-slate-800 p-3 transition hover:bg-blue-700"
              >
                <FaLinkedinIn size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="mb-5 text-xl font-semibold">
              Quick Links
            </h3>

            <ul className="space-y-3 text-slate-300">
              <li>
                <Link
                  to="/"
                  className="transition hover:text-white"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/shop"
                  className="transition hover:text-white"
                >
                  Shop
                </Link>
              </li>

              <li>
                <Link
                  to="/cart"
                  className="transition hover:text-white"
                >
                  Cart
                </Link>
              </li>

              <li>
                <Link
                  to="/wishlist"
                  className="transition hover:text-white"
                >
                  Wishlist
                </Link>
              </li>

              <li>
                <Link
                  to="/orders"
                  className="transition hover:text-white"
                >
                  Orders
                </Link>
              </li>

              <li>
                <Link
                  to="/profile"
                  className="transition hover:text-white"
                >
                  My Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}

          <div>
            <h3 className="mb-5 text-xl font-semibold">
              Customer Care
            </h3>

            <ul className="space-y-3 text-slate-300">
              <li className="transition hover:text-white cursor-pointer">
                Help Center
              </li>

              <li className="transition hover:text-white cursor-pointer">
                Returns & Refunds
              </li>

              <li className="transition hover:text-white cursor-pointer">
                Shipping Policy
              </li>

              <li className="transition hover:text-white cursor-pointer">
                Privacy Policy
              </li>

              <li className="transition hover:text-white cursor-pointer">
                Terms & Conditions
              </li>
            </ul>
          </div>

          {/* Newsletter */}

          <div>
            <h3 className="mb-5 flex items-center gap-2 text-xl font-semibold">
              <Mail size={20} />
              Newsletter
            </h3>

            <p className="mb-5 text-slate-300">
              Subscribe to receive exclusive offers,
              discounts and the latest product updates.
            </p>

            <div className="flex overflow-hidden rounded-xl">
              <input
                type="email"
                placeholder="Enter your email"
                className="
                  w-full
                  bg-white
                  px-4
                  py-3
                  text-black
                  outline-none
                "
              />

              <button
                className="
                  flex
                  items-center
                  justify-center
                  bg-blue-600
                  px-5
                  transition
                  hover:bg-blue-700
                "
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}

        <div
          className="
            flex
            flex-col
            items-center
            justify-between
            gap-4
            border-t
            border-slate-700
            py-6
            text-sm
            text-slate-400
            md:flex-row
          "
        >
          <p>
            © 2026 <span className="font-semibold">ShopVerse</span>.
            All Rights Reserved.
          </p>

          <p>
            Designed & Developed by
            <span className="ml-1 font-semibold text-white">
              Nikhil Patil
            </span>
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
