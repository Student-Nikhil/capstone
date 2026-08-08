import { motion } from "framer-motion";
import {
  CheckCircle,
  ShoppingBag,
  Package,
  Home,
} from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../../components/common/Container";

const OrderSuccess = () => {
  const orderId = `SV-${Math.floor(
    100000 + Math.random() * 900000
  )}`;

  const orderDate = new Date().toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <section className="min-h-screen bg-slate-50 pt-32 pb-20">
      <Container>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="
            mx-auto
            max-w-3xl
            rounded-3xl
            bg-white
            p-10
            text-center
            shadow-lg
          "
        >

          {/* Success Icon */}

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 180,
              damping: 10,
            }}
            className="
              mx-auto
              mb-8
              flex
              h-28
              w-28
              items-center
              justify-center
              rounded-full
              bg-green-100
            "
          >
            <CheckCircle
              size={70}
              className="text-green-600"
            />
          </motion.div>

          {/* Badge */}

          <div
            className="
              inline-flex
              rounded-full
              bg-green-100
              px-5
              py-2
              text-sm
              font-semibold
              text-green-700
            "
          >
            🎉 Thank you for your purchase
          </div>

          {/* Heading */}

          <h1 className="mt-6 text-5xl font-bold text-slate-900">
            Order Placed Successfully!
          </h1>

          <p className="mt-6 text-lg text-slate-600">
            Thank you for shopping with
            <span className="font-semibold text-blue-600">
              {" "}
              ShopVerse
            </span>.
          </p>

          <p className="mt-2 text-slate-500">
            Your order has been confirmed and is now
            being processed.
          </p>

          {/* Order Details */}

          <div className="mt-10 rounded-2xl border bg-slate-50 p-8">

            <div className="flex items-center justify-between border-b pb-4">
              <span className="font-semibold text-slate-600">
                Order ID
              </span>

              <span className="font-bold text-blue-600">
                {orderId}
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between border-b pb-4">
              <span className="font-semibold text-slate-600">
                Order Date
              </span>

              <span className="font-bold">
                {orderDate}
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between border-b pb-4">
              <span className="font-semibold text-slate-600">
                Payment Status
              </span>

              <span className="font-bold text-green-600">
                Successful
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span className="font-semibold text-slate-600">
                Estimated Delivery
              </span>

              <span className="font-bold">
                3 - 5 Business Days
              </span>
            </div>

          </div>

          {/* Delivery Card */}

          <div className="mt-10 rounded-2xl border bg-blue-50 p-8">

            <Package
              size={45}
              className="mx-auto mb-4 text-blue-600"
            />

            <h2 className="text-2xl font-bold">
              Your package is being prepared
            </h2>

            <p className="mt-3 text-slate-600">
              You will receive an email and SMS with
              tracking details once your package has
              been shipped.
            </p>

          </div>

          {/* Buttons */}

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">

            <Link
              to="/shop"
              className="
                flex
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-blue-600
                px-8
                py-4
                font-semibold
                text-white
                transition
                hover:bg-blue-700
              "
            >
              <ShoppingBag size={20} />
              Continue Shopping
            </Link>

            <Link
              to="/"
              className="
                flex
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                px-8
                py-4
                font-semibold
                transition
                hover:bg-slate-100
              "
            >
              <Home size={20} />
              Back to Home
            </Link>

          </div>

        </motion.div>

      </Container>
    </section>
  );
};

export default OrderSuccess;