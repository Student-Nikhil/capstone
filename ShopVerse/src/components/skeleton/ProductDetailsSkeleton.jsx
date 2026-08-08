const ProductDetailsSkeleton = () => {
  return (
    <section className="animate-pulse bg-slate-50 py-16">

      <div className="mx-auto grid max-w-7xl gap-16 px-5 lg:grid-cols-2">

        <div className="h-[500px] rounded-3xl bg-slate-200"></div>

        <div>

          <div className="h-8 w-40 rounded bg-slate-200"></div>

          <div className="mt-6 h-10 w-full rounded bg-slate-200"></div>

          <div className="mt-5 h-6 w-52 rounded bg-slate-200"></div>

          <div className="mt-8 h-12 w-44 rounded bg-slate-200"></div>

          <div className="mt-8 h-40 rounded bg-slate-200"></div>

          <div className="mt-10 h-14 w-60 rounded-xl bg-slate-200"></div>

        </div>

      </div>

    </section>
  );
};

export default ProductDetailsSkeleton;