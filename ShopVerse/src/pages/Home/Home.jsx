import Hero from "../../components/home/Hero";
import BrandSection from "../../components/home/BrandSection";
import CategorySection from "../../components/home/CategorySection";
import FeaturedProducts from "../../components/products/FeaturedProducts";

const Home = () => {
  return (
    <>
      <Hero />
      <BrandSection />
      <CategorySection />
      <FeaturedProducts />
    </>
  );
};

export default Home;