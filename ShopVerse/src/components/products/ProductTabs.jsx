const categories = [
  "All",
  "Electronics",
  "Fashion",
  "Shoes",
  "Accessories",
];

const ProductTabs = ({ activeTab, setActiveTab }) => {
  return (
    <div className="mb-12 flex flex-wrap justify-center gap-4">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setActiveTab(category)}
          className={`rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ${
            activeTab === category
              ? "bg-blue-600 text-white shadow-lg"
              : "bg-slate-100 text-slate-700 hover:bg-blue-100"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default ProductTabs;