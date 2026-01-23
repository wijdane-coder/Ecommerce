import express from "express";

const router = express.Router();

// exemple de route
router.post("/login", (req, res) => {
  res.json({ message: "Login OK" });
});

router.post("/register", (req, res) => {
  res.json({ message: "Register OK" });
});

// ✅ EXPORT PAR DÉFAUT (OBLIGATOIRE)
export default router;
