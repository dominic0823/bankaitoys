import { Router, Request, Response } from "express";
import { toys, categories } from "../data/toys";

const router = Router();

router.get("/", (_req: Request, res: Response) => {
  const { category, search, sort } = _req.query as Record<string, string>;

  let result = [...toys];

  if (category && category !== "All") {
    result = result.filter((t) => t.category === category);
  }

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (t) => t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)
    );
  }

  if (sort === "price-asc") result.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") result.sort((a, b) => b.price - a.price);
  else if (sort === "rating") result.sort((a, b) => b.rating - a.rating);

  res.json({ toys: result, total: result.length });
});

router.get("/categories", (_req: Request, res: Response) => {
  res.json({ categories });
});

router.get("/:id", (req: Request, res: Response) => {
  const toy = toys.find((t) => t.id === req.params.id);
  if (!toy) return res.status(404).json({ error: "Toy not found" });
  res.json(toy);
});

export default router;
