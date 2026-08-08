import { Star } from "lucide-react";

const ReviewCard = ({ review }) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      {/* Header */}

      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            {review.name}
          </h3>

          <p className="text-sm text-slate-500">
            {review.date}
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-full bg-yellow-50 px-3 py-1">
          <Star
            size={16}
            className="fill-yellow-400 text-yellow-400"
          />

          <span className="font-semibold">
            {review.rating}
          </span>
        </div>
      </div>

      {/* Review */}

      <p className="leading-7 text-slate-600">
        {review.comment}
      </p>
    </div>
  );
};

export default ReviewCard;