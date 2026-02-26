const jwt = require("jsonwebtoken");
const prisma = require("../config/database");

async function authenticate(req, res, next) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) return res.status(401).json({ error: "Token requerido" });
  try {
    const { userId } = jwt.verify(header.split(" ")[1], process.env.JWT_SECRET);
    req.user = await prisma.user.findUnique({ where: { id: userId }, select: { id: true, name: true, email: true, role: true } });
    if (!req.user) return res.status(401).json({ error: "Usuario no encontrado" });
    next();
  } catch { res.status(401).json({ error: "Token invalido" }); }
}

function optionalAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) return next();
  try {
    const { userId } = jwt.verify(header.split(" ")[1], process.env.JWT_SECRET);
    prisma.user.findUnique({ where: { id: userId }, select: { id: true } }).then(u => { req.user = u; next(); }).catch(() => next());
  } catch { next(); }
}

module.exports = { authenticate, optionalAuth };
