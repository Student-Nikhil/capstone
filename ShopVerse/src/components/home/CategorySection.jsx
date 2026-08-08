import Container from "../common/Container";
import CategoryCard from "./CategoryCard";
import { categories } from "../../data/categories";

const CategorySection = () => {
  return (
    <section className="py-24 bg-white">
      <Container>
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold">
            Shop by Categories
          </h2>

          <p className="mt-4 text-slate-500">
            Discover thousands of premium products.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default CategorySection;