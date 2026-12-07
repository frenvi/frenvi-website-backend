import crypto from "crypto";

const b64url = (buf) =>
  Buffer.from(buf).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

const secret = () =>
  process.env.ADMIN_SECRET || `${process.env.ADMIN_USERNAME}:${process.env.ADMIN_PASSWORD}:frenvi-admin`;

const sign = (payload) =>
  crypto.createHmac("sha256", secret()).update(payload).digest("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

const TOKEN_TTL = 12 * 60 * 60 * 1000; // 12 hours

export const adminLogin = (req, res) => {
  const adminUser = process.env.ADMIN_USERNAME;
  const adminPass = process.env.ADMIN_PASSWORD;
  if (!adminUser || !adminPass) {
    return res.status(500).json({ error: "Admin credentials not configured" });
  }
  const { username, password } = req.body || {};
  if (username !== adminUser || password !== adminPass) {
    return res.status(401).json({ error: "Invalid username or password" });
  }
  const payload = b64url(JSON.stringify({ u: adminUser, exp: Date.now() + TOKEN_TTL }));
  res.json({ token: `${payload}.${sign(payload)}` });
};

export const requireAdmin = (req, res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  const [payload, sig] = token.split(".");
  if (!payload || !sig || sign(payload) !== sig) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  try {
    const data = JSON.parse(Buffer.from(payload.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString());
    if (!data.exp || data.exp < Date.now()) {
      return res.status(401).json({ error: "Token expired" });
    }
  } catch {
    return res.status(401).json({ error: "Invalid token" });
  }
  next();
};
