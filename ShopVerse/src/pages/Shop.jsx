import ShopHeader from "../components/shop/ShopHeader";
import ShopToolbar from "../components/shop/ShopToolbar";
import ShopSidebar from "../components/shop/ShopSidebar";
import ShopProducts from "../components/shop/ShopProducts";

const Shop = () => {
  return (
    <div className="bg-slate-50 py-24">
      <ShopHeader />

      <div className="mx-auto flex max-w-[1440px] gap-8 px-6 lg:px-10">
        <ShopSidebar />

        <div className="flex-1">
          <ShopToolbar />

          <ShopProducts />
        </div>
      </div>
    </div>
  );
};

export default Shop;