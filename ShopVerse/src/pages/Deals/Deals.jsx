import { motion } from "framer-motion";
import {
  BadgePercent,
  ShoppingBag,
  Gift,
  Zap,
} from "lucide-react";

import Container from "../../components/common/Container";

const deals = [
  {
    title: "Summer Sale",
    discount: "Up to 60% OFF",
    icon: <ShoppingBag size={40} />,
    color: "bg-blue-600",
  },
  {
    title: "Electronics",
    discount: "Flat 40% OFF",
    icon: <Zap size={40} />,
    color: "bg-purple-600",
  },
  {
    title: "Fashion Week",
    discount: "Buy 2 Get 1 Free",
    icon: <Gift size={40} />,
    color: "bg-pink-600",
  },
  {
    title: "Special Coupon",
    discount: "Extra 20% OFF",
    icon: <BadgePercent size={40} />,
    color: "bg-green-600",
  },
];

const Deals = () => {
  return (
    <section className="min-h-screen bg-slate-50 pt-32 pb-20">
      <Container>
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-bold">
            Today's Best Deals
          </h1>

          <p className="mt-4 text-slate-600">
            Grab exciting offers before they're gone.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {deals.map((deal, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
              className="rounded-3xl bg-white p-8 shadow-lg"
            >
              <div
                className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl text-white ${deal.color}`}
              >
                {deal.icon}
              </div>

              <h2 className="text-2xl font-bold">
                {deal.title}
              </h2>

              <p className="mt-3 text-lg font-semibold text-blue-600">
                {deal.discount}
              </p>

              <button
                className="
                  mt-8
                  w-full
                  rounded-xl
                  bg-blue-600
                  py-3
                  font-semibold
                  text-white
                  transition
                  hover:bg-blue-700
                "
              >
                Shop Now
              </button>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Deals;