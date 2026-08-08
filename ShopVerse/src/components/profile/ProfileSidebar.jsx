import {
  User,
  Package,
  Heart,
  ShoppingCart,
  Scale,
  LogOut,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { logout } from "../../redux/slices/authSlice";

const menuItems = [
  {
    title: "My Profile",
    icon: User,
    path: "/profile",
  },
  {
    title: "My Orders",
    icon: Package,
    path: "/orders",
  },
  {
    title: "Wishlist",
    icon: Heart,
    path: "/wishlist",
  },
  {
    title: "Cart",
    icon: ShoppingCart,
    path: "/cart",
  },
  {
    title: "Compare",
    icon: Scale,
    path: "/compare",
  },
];

const ProfileSidebar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    toast.success("Logged out successfully");
    navigate("/login", { replace: true });
  };

  return (
    <aside
      className="
        rounded-3xl
        bg-white
        p-6
        shadow-sm
      "
    >
      <h2
        className="
          mb-8
          text-2xl
          font-bold
        "
      >
        My Account
      </h2>

      <nav className="space-y-3">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `
                flex
                items-center
                gap-4
                rounded-xl
                px-5
                py-4
                font-semibold
                transition
                ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "hover:bg-slate-100"
                }
              `
              }
            >
              <Icon size={20} />

              {item.title}
            </NavLink>
          );
        })}

        <button
          type="button"
          onClick={handleLogout}
          className="
            mt-6
            flex
            w-full
            items-center
            gap-4
            rounded-xl
            border
            px-5
            py-4
            font-semibold
            transition
            hover:bg-red-50
            hover:text-red-600
          "
        >
          <LogOut size={20} />

          Logout
        </button>
      </nav>
    </aside>
  );
};

export default ProfileSidebar;
