import { Router } from "express";
const router = Router();

// TODO: create a helper function parseQueryNumbers(req, res) that:
// - reads a and b from req.query
// - validates they are both finite numbers
// - if invalid, sends res.status(400).json({ error: "Invalid numbers" }) and returns null
// - otherwise returns { a, b }
function parseQueryNumbers(req, res) {
  const a = Number(req.query.a);
  const b = Number(req.query.b);

  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    res.status(400).json({ error: "Invalid numbers" });
    return null;
  }

  return { a, b };
}

// /add?a=1&b=2
router.get("/add", (req, res) => {
  const nums = parseQueryNumbers(req, res);
  if (!nums) return;
  const { a, b } = nums;
  res.json({ result: a + b });
});

// TODO: add /sub route that subtracts b from a and returns JSON { result }
router.get("/sub", (req, res) => {
  const nums = parseQueryNumbers(req, res);
  if (!nums) return;
  const { a, b } = nums;
  res.json({ result: a - b });
});

// TODO: add /mul route that multiplies a and b
router.get("/mul", (req, res) => {
  const nums = parseQueryNumbers(req, res);
  if (!nums) return;
  const { a, b } = nums;
  res.json({ result: a * b });
});

// TODO: add /div route that divides a by b, return 400 if b is 0
router.get("/div", (req, res) => {
  const nums = parseQueryNumbers(req, res);
  if (!nums) return;
  const { a, b } = nums;
  if (b === 0) {
    res.status(400).json({ error: "Cannot divide by zero" });
    return;
  }
  res.json({ result: a / b });
});

export default router;
