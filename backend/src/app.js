const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/jobs", require("./routes/jobRoutes"));
app.get("/api/health", (_, res) => res.json({ status: "ok" }));
app.use((err, _req, res, _next) => {
  if (err.code === "P2002") return res.status(409).json({ error: "Ya existe un registro con ese dato" });
  res.status(err.status || 500).json({ error: err.message || "Error interno" });
});
app.listen(process.env.PORT || 3002, () => console.log(`DevJobs API en http://localhost:${process.env.PORT || 3002}`));
