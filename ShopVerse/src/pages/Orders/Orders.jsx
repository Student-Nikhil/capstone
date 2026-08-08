import { motion } from "framer-motion";
import {
  Package,
  Truck,
  CheckCircle2,
} from "lucide-react";

import { useSelector } from "react-redux";

import Container from "../../components/common/Container";

const Orders = () => {
  const orders = useSelector(
    (state) => state.orders.orders
  );

  return (
    <section className="min-h-screen bg-slate-50 py-16">
      <Container>

        <div className="mb-12">
          <h1 className="text-4xl font-bold">
            My Orders
          </h1>

          <p className="mt-3 text-slate-500">
            Track and manage your previous orders.
          </p>
        </div>

        {orders.length === 0 ? (

          <div className="rounded-3xl bg-white py-24 text-center shadow-sm">

            <Package
              size={70}
              className="mx-auto text-slate-300"
            />

            <h2 className="mt-6 text-3xl font-bold">
              No Orders Yet
            </h2>

            <p className="mt-3 text-slate-500">
              Place your first order to see it here.
            </p>

          </div>

        ) : (

          <div className="space-y-8">

            {orders.map((order) => (

              <motion.div
                key={order.id}
                whileHover={{ y: -5 }}
                className="rounded-3xl border bg-white p-6 shadow-sm"
              >

                <div className="flex flex-col gap-8 lg:flex-row lg:items-center">

                  {/* Product */}

                  <div className="flex flex-1 items-center gap-6">

                    <img
                      src={order.image}
                      alt={order.title}
                      className="h-32 w-32 rounded-2xl bg-slate-100 p-4 object-contain"
                    />

                    <div>

                      <h2 className="text-2xl font-bold">
                        {order.title}
                      </h2>

                      <p className="mt-2 text-slate-500">
                        Order ID : {order.id}
                      </p>

                      <p className="text-slate-500">
                        Ordered on : {order.date}
                      </p>

                      <p className="mt-3 text-2xl font-bold text-blue-600">
                        ₹{order.total}
                      </p>

                    </div>

                  </div>

                  {/* Status */}

                  <div className="flex flex-col items-start gap-4 lg:items-end">

                    {order.status === "Delivered" && (
                      <div className="flex items-center gap-2 rounded-full bg-green-100 px-5 py-2 font-semibold text-green-700">
                        <CheckCircle2 size={18} />
                        Delivered
                      </div>
                    )}

                    {order.status === "Shipped" && (
                      <div className="flex items-center gap-2 rounded-full bg-blue-100 px-5 py-2 font-semibold text-blue-700">
                        <Truck size={18} />
                        Shipped
                      </div>
                    )}

                    {order.status === "Processing" && (
                      <div className="flex items-center gap-2 rounded-full bg-yellow-100 px-5 py-2 font-semibold text-yellow-700">
                        <Package size={18} />
                        Processing
                      </div>
                    )}

                    <button
                      className="
                        rounded-xl
                        bg-blue-600
                        px-6
                        py-3
                        font-semibold
                        text-white
                        transition
                        hover:bg-blue-700
                      "
                    >
                      View Details
                    </button>

                  </div>

                </div>

              </motion.div>

            ))}

          </div>

        )}

      </Container>
    </section>
  );
};

export default Orders;