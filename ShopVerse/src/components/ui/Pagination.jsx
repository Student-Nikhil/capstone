import { ChevronLeft, ChevronRight } from "lucide-react";

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  if (totalPages <= 1) return null;

  return (
    <div className="mt-14 flex items-center justify-center gap-3 flex-wrap">

      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="
          flex
          items-center
          gap-2
          rounded-xl
          border
          bg-white
          px-5
          py-3
          transition
          hover:bg-slate-100
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
      >
        <ChevronLeft size={18} />
        Previous
      </button>

      {Array.from(
        { length: totalPages },
        (_, index) => (
          <button
            key={index}
            onClick={() =>
              onPageChange(index + 1)
            }
            className={`
              h-11
              w-11
              rounded-xl
              font-semibold
              transition
              ${
                currentPage === index + 1
                  ? "bg-blue-600 text-white"
                  : "border bg-white hover:bg-slate-100"
              }
            `}
          >
            {index + 1}
          </button>
        )
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="
          flex
          items-center
          gap-2
          rounded-xl
          border
          bg-white
          px-5
          py-3
          transition
          hover:bg-slate-100
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
      >
        Next
        <ChevronRight size={18} />
      </button>

    </div>
  );
};

export default Pagination;