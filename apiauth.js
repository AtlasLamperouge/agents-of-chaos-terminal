// api/auth.js
const jwt = require("jsonwebtoken");

module.exports = async (req, res) => {
  try {
    if (req.method !== "POST") {
      return res.status(405).json({ message: "Method Not Allowed" });
    }

    const { code } = req.body || {};
    if (!code) {
      return res.status(400).json({ message: "Missing clearance code" });
    }

    // Environment variables (Vercel dashboard'a ekle)
    const low = process.env.AOC_LOW_CODE;
    const mid = process.env.AOC_MIDDLE_CODE;
    const hr  = process.env.AOC_HR_CODE;

    let role = null;
    if (code === hr) role = "HR";
    else if (code === mid) role = "MIDDLE";
    else if (code === low) role = "LOW";

    if (!role) {
      return res.status(401).json({ message: "Invalid clearance code" });
    }

    // Token oluştur
    const token = jwt.sign(
      { role },
      process.env.JWT_SECRET || "devsecret",
      { expiresIn: "1h" }
    );

    // Güvenli cookie set et
    res.setHeader("Set-Cookie", [
      `aoc_token=${token}; HttpOnly; Path=/; SameSite=Strict; Secure; Max-Age=3600`
    ]);

    return res.status(200).json({ role });
  } catch (err) {
    console.error("Auth error:", err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
