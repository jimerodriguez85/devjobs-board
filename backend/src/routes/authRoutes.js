const { Router } = require("express");
const ctrl = require("../controllers/authController");
const { authenticate } = require("../middleware/auth");
const r = Router();
r.post("/register", ctrl.register);
r.post("/login", ctrl.login);
r.get("/me", authenticate, ctrl.me);
module.exports = r;
