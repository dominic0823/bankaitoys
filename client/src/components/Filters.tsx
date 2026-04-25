const categories = ["All", "Building", "Science", "Plush", "Vehicles", "Puzzles", "Electronic", "Dolls"];
const sortOptions = [
  { value: "", label: "Featured" },
  { value: "price-asc", label: "Price ↑" },
  { value: "price-desc", label: "Price ↓" },
  { value: "rating", label: "Top Rated" },
];

interface FiltersProps {
  category: string;
  sort: string;
  search: string;
  onCategory: (c: string) => void;
  onSort: (s: string) => void;
  onSearch: (s: string) => void;
}

export default function Filters({ category, sort, search, onCategory, onSort, onSearch }: FiltersProps) {
  return (
    <div className="space-y-4 mb-8">
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
        <input
          type="text"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search toys..."
          className="w-full bg-vault-card border border-vault-border rounded-xl pl-9 pr-4 py-2.5 font-body text-white placeholder-gray-500 focus:outline-none focus:border-candy-pink transition-colors"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => onCategory(c)}
            className={`px-3 py-1.5 rounded-full font-body text-sm font-600 transition-all ${
              category === c
                ? "bg-candy-pink text-white scale-105"
                : "bg-vault-card border border-vault-border text-gray-300 hover:border-candy-pink/50"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="flex gap-2">
        {sortOptions.map((s) => (
          <button
            key={s.value}
            onClick={() => onSort(s.value)}
            className={`px-3 py-1.5 rounded-lg font-body text-xs font-600 transition-all ${
              sort === s.value
                ? "bg-candy-yellow text-vault-dark"
                : "bg-vault-card border border-vault-border text-gray-400 hover:text-white"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
