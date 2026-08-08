import { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../../redux/slices/authSlice";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(
      login({
        name: "Nikhil Patil",
        email: form.email,
      })
    );

    toast.success("Login Successful");

    navigate("/");
  };

  return (
    <section className="flex min-h-[calc(100vh-5rem)] items-center justify-center bg-slate-100 px-4 py-12 sm:px-6 sm:py-16">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl sm:p-10">

        <h1 className="mb-8 text-center text-4xl font-bold">
          Login
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <input
            type="email"
            placeholder="Email"
            required
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
            className="w-full rounded-xl border p-4"
          />

          <input
            type="password"
            placeholder="Password"
            required
            value={form.password}
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value,
              })
            }
            className="w-full rounded-xl border p-4"
          />

          <button
            className="w-full rounded-xl bg-blue-600 py-4 font-semibold text-white"
          >
            Login
          </button>

        </form>

        <p className="mt-6 text-center">
          Don't have an account?

          <Link
            to="/register"
            className="ml-2 text-blue-600"
          >
            Register
          </Link>

        </p>

      </div>
    </section>
  );
};

export default Login;
