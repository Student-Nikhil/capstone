import { useState } from "react";
import { useDispatch } from "react-redux";
import { Star } from "lucide-react";
import toast from "react-hot-toast";

import { addReview } from "../../redux/slices/reviewSlice";

const ReviewForm = ({ productId }) => {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    name: "",
    comment: "",
    rating: 5,
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRating = (rating) => {
    setFormData({
      ...formData,
      rating,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      formData.name.trim() === "" ||
      formData.comment.trim() === ""
    ) {
      toast.error("Please fill all fields.");
      return;
    }

    dispatch(
      addReview({
        id: Date.now(),
        productId,
        name: formData.name,
        comment: formData.comment,
        rating: formData.rating,
        date: new Date().toLocaleDateString(),
      })
    );

    toast.success("Review submitted successfully!");

    setFormData({
      name: "",
      comment: "",
      rating: 5,
    });
  };

  return (
    <div className="mt-16 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="mb-8 text-3xl font-bold">
        Write a Review
      </h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        <div>
          <label className="mb-2 block font-medium">
            Your Name
          </label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-600"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Rating
          </label>

          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() =>
                  handleRating(star)
                }
              >
                <Star
                  size={28}
                  className={
                    star <= formData.rating
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-slate-300"
                  }
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Your Review
          </label>

          <textarea
            rows={5}
            name="comment"
            value={formData.comment}
            onChange={handleChange}
            placeholder="Share your experience..."
            className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-600"
          />
        </div>

        <button
          type="submit"
          className="rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-700"
        >
          Submit Review
        </button>
      </form>
    </div>
  );
};

export default ReviewForm;