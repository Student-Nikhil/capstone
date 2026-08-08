import { motion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  MapPin,
  ShoppingBag,
  Heart,
  ShoppingCart,
  Pencil,
} from "lucide-react";

import { useSelector } from "react-redux";

import Container from "../../components/common/Container";
import ProfileSidebar from "../../components/profile/ProfileSidebar";

const Profile = () => {
  const cartItems = useSelector((state) => state.cart.items);

  const wishlistItems = useSelector((state) => state.wishlist.items);

  const orders = useSelector((state) => state.orders.orders);

  const totalCartItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <section className="min-h-screen bg-slate-50 pt-32 pb-20">
      <Container>
        {/* Heading */}

        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900">My Profile</h1>

          <p className="mt-3 text-slate-500">
            Manage your account information and view your shopping activity.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Card */}

          <div className="lg:col-span-3">
            <ProfileSidebar />
          </div>

          {/* Right Section */}

          <div className="space-y-8 lg:col-span-9">
            {/* Personal Info */}

            <motion.div
              whileHover={{ y: -4 }}
              className="rounded-3xl bg-white p-8 shadow-sm"
            >
              <h2 className="mb-8 text-2xl font-bold">Personal Information</h2>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <User className="text-blue-600" />

                  <div>
                    <p className="text-sm text-slate-500">Full Name</p>

                    <h3 className="font-semibold">ShopVerse User</h3>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Mail className="text-blue-600" />

                  <div>
                    <p className="text-sm text-slate-500">Email</p>

                    <h3 className="font-semibold">user@example.com</h3>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Phone className="text-blue-600" />

                  <div>
                    <p className="text-sm text-slate-500">Phone</p>

                    <h3 className="font-semibold">+91 9876543210</h3>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <MapPin className="text-blue-600" />

                  <div>
                    <p className="text-sm text-slate-500">Address</p>

                    <h3 className="font-semibold">
                      Mumbai, Maharashtra, India
                    </h3>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Statistics */}

            <div className="grid gap-6 md:grid-cols-3">
              <motion.div
                whileHover={{ y: -5 }}
                className="rounded-3xl bg-white p-8 text-center shadow-sm"
              >
                <ShoppingBag size={40} className="mx-auto text-blue-600" />

                <h2 className="mt-5 text-4xl font-bold">{orders.length}</h2>

                <p className="mt-2 text-slate-500">Orders</p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="rounded-3xl bg-white p-8 text-center shadow-sm"
              >
                <Heart size={40} className="mx-auto text-red-500" />

                <h2 className="mt-5 text-4xl font-bold">
                  {wishlistItems.length}
                </h2>

                <p className="mt-2 text-slate-500">Wishlist</p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="rounded-3xl bg-white p-8 text-center shadow-sm"
              >
                <ShoppingCart size={40} className="mx-auto text-green-600" />

                <h2 className="mt-5 text-4xl font-bold">{totalCartItems}</h2>

                <p className="mt-2 text-slate-500">Cart Items</p>
              </motion.div>
            </div>

            {/* Recent Orders */}

            <motion.div
              whileHover={{ y: -4 }}
              className="rounded-3xl bg-white p-8 shadow-sm"
            >
              <h2 className="mb-6 text-2xl font-bold">Recent Orders</h2>

              {orders.length === 0 ? (
                <p className="text-slate-500">No orders placed yet.</p>
              ) : (
                <div className="space-y-5">
                  {orders
                    .slice()
                    .reverse()
                    .slice(0, 5)
                    .map((order) => (
                      <div
                        key={order.id}
                        className="
                          flex
                          items-center
                          justify-between
                          rounded-2xl
                          border
                          p-5
                        "
                      >
                        <div className="flex items-center gap-4">
                          <img
                            src={order.image}
                            alt={order.title}
                            className="h-20 w-20 rounded-xl bg-slate-100 object-contain p-2"
                          />

                          <div>
                            <h3 className="font-semibold">{order.title}</h3>

                            <p className="text-sm text-slate-500">{order.id}</p>

                            <p className="text-sm text-slate-500">
                              {order.date}
                            </p>
                          </div>
                        </div>

                        <div className="text-right">
                          <h3 className="font-bold text-blue-600">
                            ₹{order.total}
                          </h3>

                          <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm font-semibold text-yellow-700">
                            {order.status}
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Profile;
