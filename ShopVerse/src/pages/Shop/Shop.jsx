import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import Container from "../../components/common/Container";
import ProductCard from "../../components/products/ProductCard";
import ProductCardSkeleton from "../../components/skeleton/ProductCardSkeleton";
import Pagination from "../../components/ui/Pagination";

import {
  setCategory,
  setRating,
  setSort,
  setSearch,
} from "../../redux/slices/productSlice";

const Shop = () => {
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 9;

  const {
    items = [],
    loading,
    search,
    category,
    sort,
    rating,
  } = useSelector((state) => state.products);

  let filteredProducts = [...items];

  // Search

  if (search.trim()) {
    filteredProducts = filteredProducts.filter((product) =>
      product.title
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }

  // Category

  if (category !== "all") {
    filteredProducts = filteredProducts.filter(
      (product) => product.category === category
    );
  }

  // Rating

  if (rating > 0) {
    filteredProducts = filteredProducts.filter(
      (product) => product.rating.rate >= rating
    );
  }

  // Sorting

  switch (sort) {
    case "low-high":
      filteredProducts.sort((a, b) => a.price - b.price);
      break;

    case "high-low":
      filteredProducts.sort((a, b) => b.price - a.price);
      break;

    case "rating":
      filteredProducts.sort(
        (a, b) => b.rating.rate - a.rating.rate
      );
      break;

    default:
      break;
  }

  useEffect(() => {
    setCurrentPage(1);
  }, [search, category, rating, sort]);

  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  const indexOfLastProduct =
    currentPage * productsPerPage;

  const indexOfFirstProduct =
    indexOfLastProduct - productsPerPage;

  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  const clearFilters = () => {
    dispatch(setCategory("all"));
    dispatch(setRating(0));
    dispatch(setSort("default"));
    dispatch(setSearch(""));
  };

  return (
    <section className="min-h-screen bg-slate-50 pt-32 pb-20">
      <Container>

        {/* Header */}

        <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <h1 className="text-4xl font-bold text-slate-900">
              Shop
            </h1>

            <p className="mt-2 text-slate-500">
              Discover premium products with amazing offers.
            </p>
          </div>

          <div className="text-sm text-slate-500">
            Home
            <span className="mx-2">/</span>
            <span className="font-semibold text-blue-600">
              Shop
            </span>
          </div>

        </div>

        <div className="grid gap-8 lg:grid-cols-12">

          {/* Sidebar */}

          <aside className="lg:col-span-3">

            <div className="sticky top-28 rounded-3xl border bg-white p-6 shadow-sm">

              <div className="mb-6 flex items-center justify-between">

                <h2 className="text-2xl font-bold">
                  Filters
                </h2>

                <button
                  onClick={clearFilters}
                  className="text-sm font-semibold text-blue-600 hover:underline"
                >
                  Clear
                </button>

              </div>

              <div>

                <h3 className="mb-4 font-semibold">
                  Categories
                </h3>

                <div className="space-y-3">

                  {[
                    ["all", "All Products"],
                    ["electronics", "Electronics"],
                    ["jewelery", "Jewellery"],
                    ["men's clothing", "Men's Clothing"],
                    ["women's clothing", "Women's Clothing"],
                  ].map(([value, label]) => (

                    <label
                      key={value}
                      className="flex cursor-pointer items-center gap-3"
                    >
                      <input
                        type="radio"
                        checked={category === value}
                        onChange={() =>
                          dispatch(setCategory(value))
                        }
                      />

                      {label}

                    </label>

                  ))}

                </div>

              </div>

              <hr className="my-8" />

              <div>

                <h3 className="mb-4 font-semibold">
                  Rating
                </h3>

                <div className="space-y-3">

                  {[
                    [0, "All Ratings"],
                    [4, "4★ & Above"],
                    [3, "3★ & Above"],
                    [2, "2★ & Above"],
                  ].map(([value, label]) => (

                    <label
                      key={value}
                      className="flex cursor-pointer items-center gap-3"
                    >
                      <input
                        type="radio"
                        checked={rating === value}
                        onChange={() =>
                          dispatch(setRating(value))
                        }
                      />

                      {label}

                    </label>

                  ))}

                </div>

              </div>

            </div>

          </aside>

          {/* Products */}

          <section className="lg:col-span-9">

            <div className="mb-8 flex flex-col gap-4 rounded-3xl border bg-white p-5 shadow-sm lg:flex-row lg:items-center lg:justify-between">

              <h2 className="text-2xl font-bold">
                {filteredProducts.length} Products Found
              </h2>

              <select
                value={sort}
                onChange={(e) =>
                  dispatch(setSort(e.target.value))
                }
                className="rounded-xl border px-4 py-3 outline-none"
              >
                <option value="default">
                  Default Sorting
                </option>

                <option value="low-high">
                  Price: Low → High
                </option>

                <option value="high-low">
                  Price: High → Low
                </option>

                <option value="rating">
                  Highest Rated
                </option>

              </select>

            </div>

            {loading ? (

              <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">

                {Array.from({ length: 9 }).map((_, index) => (
                  <ProductCardSkeleton key={index} />
                ))}

              </div>

            ) : filteredProducts.length === 0 ? (

              <div className="rounded-3xl bg-white py-24 text-center shadow-sm">

                <h2 className="text-3xl font-bold">
                  No Products Found
                </h2>

                <p className="mt-3 text-slate-500">
                  Try changing your filters.
                </p>

              </div>

            ) : (

              <>
                <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">

                  {currentProducts.map((product) => (

                    <ProductCard
                      key={product.id}
                      product={product}
                    />

                  ))}

                </div>

                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={(page) => {
                    setCurrentPage(page);

                    window.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    });
                  }}
                />
              </>

            )}

          </section>

        </div>

      </Container>
    </section>
  );
};

export default Shop;