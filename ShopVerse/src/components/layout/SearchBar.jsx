import { useEffect, useRef, useState ,useMemo,} from "react";
import { Search } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { setSearch } from "../../redux/slices/productSlice";
import SearchSuggestions from "./SearchSuggestions";
import useDebounce from "../../hooks/useDebounce";

const SearchBar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { items = [], search } = useSelector((state) => state.products);

  const [showSuggestions, setShowSuggestions] = useState(false);

  const debouncedSearch = useDebounce(search, 300);

  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleChange = (e) => {
    dispatch(setSearch(e.target.value));
    setShowSuggestions(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    navigate("/shop");

    setShowSuggestions(false);
  };

  return (
    <div ref={wrapperRef} className="relative hidden w-80 lg:block">
      <form onSubmit={handleSubmit}>
        <Search
          size={18}
          className="
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            text-slate-400
          "
        />

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={handleChange}
          onFocus={() => setShowSuggestions(true)}
          className="
            w-full
            rounded-full
            border
            border-slate-200
            bg-slate-50
            py-3
            pl-11
            pr-5
            outline-none
            transition
            focus:border-blue-600
            focus:bg-white
          "
        />
      </form>

      {showSuggestions && debouncedSearch.trim() && (
        <SearchSuggestions
          products={items}
          search={debouncedSearch}
          onClose={() => setShowSuggestions(false)}
        />
      )}
    </div>
  );
};

export default SearchBar;
