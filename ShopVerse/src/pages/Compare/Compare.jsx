import { useDispatch, useSelector } from "react-redux";
import { Trash2, Star } from "lucide-react";

import Container from "../../components/common/Container";

import {
  toggleCompare,
  clearCompare,
} from "../../redux/slices/compareSlice";

const Compare = () => {
  const dispatch = useDispatch();

  const { items } = useSelector(
    (state) => state.compare
  );

  if (items.length === 0) {
    return (
      <section className="min-h-screen bg-slate-50 pt-32 pb-20">
        <Container>

          <div className="rounded-3xl bg-white py-24 text-center shadow-sm">

            <h1 className="text-4xl font-bold">
              Product Comparison
            </h1>

            <p className="mt-4 text-slate-500">
              No products selected for comparison.
            </p>

          </div>

        </Container>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-slate-50 pt-32 pb-20">
      <Container>

        <div className="mb-10 flex items-center justify-between">

          <div>

            <h1 className="text-4xl font-bold">
              Compare Products
            </h1>

            <p className="mt-2 text-slate-500">
              Compare features side by side.
            </p>

          </div>

          <button
            onClick={() => dispatch(clearCompare())}
            className="rounded-xl bg-red-500 px-5 py-3 font-semibold text-white hover:bg-red-600"
          >
            Clear All
          </button>

        </div>

        <div className="overflow-x-auto rounded-3xl bg-white shadow-sm">

          <table className="min-w-full border-collapse">

            <tbody>

              <tr>
                <th className="border p-5 text-left">
                  Product
                </th>

                {items.map((product) => (
                  <td
                    key={product.id}
                    className="border p-5 text-center"
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      className="mx-auto h-36 object-contain"
                    />

                    <h3 className="mt-4 font-semibold">
                      {product.title}
                    </h3>

                    <button
                      onClick={() =>
                        dispatch(toggleCompare(product))
                      }
                      className="mt-4 text-red-500"
                    >
                      <Trash2 size={20} />
                    </button>

                  </td>
                ))}
              </tr>

              <tr>
                <th className="border p-5 text-left">
                  Price
                </th>

                {items.map((product) => (
                  <td
                    key={product.id}
                    className="border p-5 text-center font-bold text-blue-600"
                  >
                    ₹{Math.round(product.price)}
                  </td>
                ))}
              </tr>

              <tr>
                <th className="border p-5 text-left">
                  Rating
                </th>

                {items.map((product) => (
                  <td
                    key={product.id}
                    className="border p-5"
                  >
                    <div className="flex items-center justify-center gap-2">

                      <Star
                        fill="currentColor"
                        className="text-yellow-500"
                        size={18}
                      />

                      {product.rating.rate}

                    </div>
                  </td>
                ))}
              </tr>

              <tr>
                <th className="border p-5 text-left">
                  Category
                </th>

                {items.map((product) => (
                  <td
                    key={product.id}
                    className="border p-5 text-center"
                  >
                    {product.category}
                  </td>
                ))}
              </tr>

              <tr>
                <th className="border p-5 text-left">
                  Description
                </th>

                {items.map((product) => (
                  <td
                    key={product.id}
                    className="border p-5 text-sm text-slate-600"
                  >
                    {product.description}
                  </td>
                ))}
              </tr>

            </tbody>

          </table>

        </div>

      </Container>
    </section>
  );
};

export default Compare;