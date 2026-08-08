import { useSelector } from "react-redux";
import { Star } from "lucide-react";

import ReviewCard from "./ReviewCard";
import ReviewForm from "./ReviewForm";

const ReviewSection = ({ productId }) => {
  const { reviews } = useSelector(
    (state) => state.reviews
  );

  const productReviews = reviews.filter(
    (review) => review.productId === productId
  );

  const averageRating =
    productReviews.length > 0
      ? (
          productReviews.reduce(
            (sum, review) => sum + review.rating,
            0
          ) / productReviews.length
        ).toFixed(1)
      : 0;

  return (
    <section className="mt-20">

      <div className="mb-10 flex flex-col gap-5 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:flex-row md:items-center md:justify-between">

        <div>

          <h2 className="text-3xl font-bold">
            Customer Reviews
          </h2>

          <p className="mt-2 text-slate-500">
            {productReviews.length} Review
            {productReviews.length !== 1 && "s"}
          </p>

        </div>

        <div className="flex items-center gap-3 rounded-2xl bg-yellow-50 px-6 py-4">

          <Star
            className="fill-yellow-400 text-yellow-400"
            size={24}
          />

          <div>

            <h3 className="text-2xl font-bold">
              {averageRating}
            </h3>

            <p className="text-sm text-slate-500">
              Average Rating
            </p>

          </div>

        </div>

      </div>

      {productReviews.length === 0 ? (

        <div className="rounded-3xl border border-dashed border-slate-300 bg-white py-16 text-center">

          <h3 className="text-2xl font-semibold">
            No Reviews Yet
          </h3>

          <ReviewForm productId={productId} />

          <p className="mt-3 text-slate-500">
            Be the first customer to review this product.
          </p>

        </div>

      ) : (

        <div className="space-y-6">

          {productReviews.map((review) => (

            <ReviewCard
              key={review.id}
              review={review}
            />

          ))}

        </div>

      )}

    </section>
  );
};

export default ReviewSection;