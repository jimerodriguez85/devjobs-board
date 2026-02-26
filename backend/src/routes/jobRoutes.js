const { Router } = require("express");
const ctrl = require("../controllers/jobController");
const { authenticate, optionalAuth } = require("../middleware/auth");
const r = Router();
r.get("/", optionalAuth, ctrl.getAll);
r.get("/saved", authenticate, ctrl.getSaved);
r.get("/:id", optionalAuth, ctrl.getById);
r.post("/:jobId/save", authenticate, ctrl.toggleSave);
module.exports = r;
