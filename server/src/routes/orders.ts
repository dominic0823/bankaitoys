import { Router, Request, Response } from "express";

const router = Router();

const orders: { id: string; items: unknown[]; total: number; createdAt: string }[] = [];

router.post("/", (req: Request, res: Response) => {
  const { items, total } = req.body;
  if (!items || !total) return res.status(400).json({ error: "Invalid order" });

  const order = {
    id: `ORD-${Date.now()}`,
    items,
    total,
    createdAt: new Date().toISOString(),
  };

  orders.push(order);
  res.status(201).json({ message: "Order placed!", order });
});

router.get("/", (_req: Request, res: Response) => {
  res.json({ orders });
});

export default router;
