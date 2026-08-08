import { useState } from "react";
import { Lock } from "lucide-react";
import toast from "react-hot-toast";

const ChangePassword = () => {
  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setPasswords({
      ...passwords,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      passwords.newPassword !== passwords.confirmPassword
    ) {
      toast.error("Passwords do not match");
      return;
    }

    toast.success("Password changed successfully");

    setPasswords({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  return (
    <div className="rounded-3xl bg-white p-8 shadow-sm">
      <h2 className="mb-8 text-3xl font-bold">
        Change Password
      </h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        {[
          ["currentPassword", "Current Password"],
          ["newPassword", "New Password"],
          ["confirmPassword", "Confirm Password"],
        ].map(([name, label]) => (
          <div key={name}>
            <label className="mb-2 block font-semibold">
              {label}
            </label>

            <div className="flex items-center rounded-xl border px-4">
              <Lock className="text-slate-400" />

              <input
                type="password"
                name={name}
                value={passwords[name]}
                onChange={handleChange}
                className="w-full px-4 py-4 outline-none"
              />
            </div>
          </div>
        ))}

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
          Update Password
        </button>
      </form>
    </div>
  );
};

export default ChangePassword;