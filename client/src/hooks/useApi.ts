import { useState, useEffect } from "react";
import { Toy } from "../types";

export function useToys(category: string, search: string, sort: string) {
  const [toys, setToys] = useState<Toy[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams();
    if (category && category !== "All") params.set("category", category);
    if (search) params.set("search", search);
    if (sort) params.set("sort", sort);

    setLoading(true);
    fetch(`/api/toys?${params}`)
      .then((r) => r.json())
      .then((data) => { setToys(data.toys); setLoading(false); })
      .catch(() => { setError("Failed to load toys"); setLoading(false); });
  }, [category, search, sort]);

  return { toys, loading, error };
}

export async function placeOrder(items: unknown[], total: number) {
  const res = await fetch("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items, total }),
  });
  return res.json();
}
