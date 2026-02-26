const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const prisma = require("../config/database");

function token(userId) { return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "7d" }); }

async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: "Todos los campos son requeridos" });
    const user = await prisma.user.create({ data: { name, email, password: await bcrypt.hash(password, 10) }, select: { id: true, name: true, email: true, role: true } });
    res.status(201).json({ user, token: token(user.id) });
  } catch (e) { next(e); }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ error: "Credenciales invalidas" });
    res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role }, token: token(user.id) });
  } catch (e) { next(e); }
}

async function me(req, res) { res.json(req.user); }

module.exports = { register, login, me };
