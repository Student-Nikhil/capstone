import { useState } from "react";
import { User, Mail, Phone } from "lucide-react";
import toast from "react-hot-toast";

const ProfileForm = () => {
  const [formData, setFormData] = useState({
    name: "ShopVerse User",
    email: "user@example.com",
    phone: "+91 9876543210",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    toast.success("Profile updated successfully");
  };

  return (
    <div className="rounded-3xl bg-white p-8 shadow-sm">
      <h2 className="mb-8 text-3xl font-bold">
        Edit Profile
      </h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        <div>
          <label className="mb-2 block font-semibold">
            Full Name
          </label>

          <div className="flex items-center rounded-xl border px-4">
            <User className="text-slate-400" />

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-4 outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block font-semibold">
            Email Address
          </label>

          <div className="flex items-center rounded-xl border px-4">
            <Mail className="text-slate-400" />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-4 outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block font-semibold">
            Phone Number
          </label>

          <div className="flex items-center rounded-xl border px-4">
            <Phone className="text-slate-400" />

            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-4 outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="
            rounded-xl
            bg-blue-600
            px-8
            py-4
            font-semibold
            text-white
            transition
            hover:bg-blue-700
          "
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default ProfileForm;