import { Router } from "express";
const router = Router();

// /add?a=1&b=2
router.get("/add", (req, res) => {
  const a = Number(req.query.a);
  const b = Number(req.query.b);
  res.json({ result: a + b });
});

export default router;
