import { motion } from "framer-motion";
import Container from "../common/Container";
import { brands } from "../../data/brands";

const BrandSection = () => {
  return (
    <section className="py-14 bg-slate-50 border-y">
      <Container>
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold">
            Trusted by Global Brands
          </h2>

          <p className="text-slate-500 mt-2">
            Premium products from the world's most loved brands.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 lg:grid-cols-8">
          {brands.map((brand) => (
            <motion.div
              key={brand}
              whileHover={{ scale: 1.08 }}
              className="rounded-2xl border bg-white py-6 text-center font-semibold shadow-sm transition"
            >
              {brand}
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default BrandSection;