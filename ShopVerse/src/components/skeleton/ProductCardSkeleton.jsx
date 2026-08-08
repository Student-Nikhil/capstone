const ProductCardSkeleton = () => {
  return (
    <div className="animate-pulse rounded-3xl border bg-white p-5 shadow-sm">

      <div className="h-56 rounded-2xl bg-slate-200"></div>

      <div className="mt-5 h-5 w-3/4 rounded bg-slate-200"></div>

      <div className="mt-3 h-4 w-1/2 rounded bg-slate-200"></div>

      <div className="mt-6 h-8 w-24 rounded bg-slate-200"></div>

      <div className="mt-6 h-12 rounded-xl bg-slate-200"></div>

    </div>
  );
};

export default ProductCardSkeleton;