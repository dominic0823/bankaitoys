import { useState } from "react";
import { useToys } from "../hooks/useApi";
import ToyCard from "../components/ToyCard";
import Filters from "../components/Filters";

export default function Shop() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const { toys, loading, error } = useToys(category, search, sort);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-10 text-center">
        <h1 className="font-display text-5xl text-white mb-2">
          Where Play <span className="text-candy-pink">Begins</span> ✨
        </h1>
        <p className="font-body text-gray-400 text-lg">Discover magical toys for curious minds</p>
      </div>

      <Filters
        category={category}
        sort={sort}
        search={search}
        onCategory={setCategory}
        onSort={setSort}
        onSearch={setSearch}
      />

      {loading && (
        <div className="flex items-center justify-center py-20">
          <div className="text-5xl animate-bounce">🧸</div>
        </div>
      )}

      {error && (
        <div className="text-center py-20">
          <p className="text-candy-pink font-body text-lg">{error}</p>
          <p className="text-gray-500 font-body mt-1 text-sm">Make sure the server is running on port 5000</p>
        </div>
      )}

      {!loading && !error && toys.length === 0 && (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🔍</div>
          <p className="text-gray-400 font-body text-lg">No toys found. Try a different search!</p>
        </div>
      )}

      {!loading && !error && (
        <>
          <p className="font-body text-gray-500 text-sm mb-4">{toys.length} toy{toys.length !== 1 ? "s" : ""} found</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {toys.map((toy) => (
              <ToyCard key={toy.id} toy={toy} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
