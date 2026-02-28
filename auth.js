import jwt from "jsonwebtoken";

export function authenticate(req, res, next) {
  const token = req.headers.authorization;

  if (!token) return res.status(401).send("Login required");

  try {
    const user = jwt.verify(token, "secret");
    req.user = user.username;
    next();
  } catch {
    res.status(403).send("Invalid token");
  }
}