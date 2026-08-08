import { motion } from "framer-motion";
import {
  ShoppingBag,
  Users,
  ShieldCheck,
  Truck,
} from "lucide-react";

import Container from "../../components/common/Container";

const About = () => {
  return (
    <section className="min-h-screen bg-slate-50 pt-32 pb-20">
      <Container>
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-center text-5xl font-bold">
              About ShopVerse
            </h1>

            <p className="mt-8 text-center text-lg leading-8 text-slate-600">
              ShopVerse is a modern e-commerce platform
              built using the MERN Stack. Our goal is to
              provide customers with a fast, secure and
              enjoyable online shopping experience.
            </p>
          </motion.div>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl bg-white p-8 shadow">
              <ShoppingBag
                className="mb-4 text-blue-600"
                size={42}
              />

              <h2 className="text-2xl font-bold">
                Premium Products
              </h2>

              <p className="mt-4 text-slate-600">
                Thousands of quality products across
                fashion, electronics and lifestyle.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow">
              <Users
                className="mb-4 text-blue-600"
                size={42}
              />

              <h2 className="text-2xl font-bold">
                Trusted Customers
              </h2>

              <p className="mt-4 text-slate-600">
                Serving customers with reliable service
                and secure online shopping.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow">
              <ShieldCheck
                className="mb-4 text-blue-600"
                size={42}
              />

              <h2 className="text-2xl font-bold">
                Secure Payments
              </h2>

              <p className="mt-4 text-slate-600">
                Your payment information is encrypted and
                completely secure.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow">
              <Truck
                className="mb-4 text-blue-600"
                size={42}
              />

              <h2 className="text-2xl font-bold">
                Fast Delivery
              </h2>

              <p className="mt-4 text-slate-600">
                Quick and reliable shipping across India.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default About;