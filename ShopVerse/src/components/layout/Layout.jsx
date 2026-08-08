import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import BackToTop from "../common/BackToTop";
import ScrollProgress from "../common/ScrollProgress";
import ScrollToTop from "../common/ScrollToTop";

const Layout = () => {
  return (
    <>
      <ScrollProgress />

      <Navbar />

      <ScrollToTop />

      {/* Push every page below the fixed navbar */}
      <main className="pt-20">
        <Outlet />
      </main>

      <Footer />

      <BackToTop />
    </>
  );
};

export default Layout;
