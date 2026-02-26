const prisma = require("../config/database");

async function getAll(req, res, next) {
  try {
    const { q, type, level, page = 1, limit = 9 } = req.query;
    const where = {};
    if (q) where.OR = [{ title: { contains: q } }, { company: { contains: q } }, { location: { contains: q } }];
    if (type) where.type = type;
    if (level) where.level = level;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [jobs, total] = await Promise.all([
      prisma.job.findMany({ where, orderBy: { createdAt: "desc" }, skip, take: parseInt(limit) }),
      prisma.job.count({ where }),
    ]);

    let savedIds = [];
    if (req.user) {
      const saved = await prisma.savedJob.findMany({ where: { userId: req.user.id }, select: { jobId: true } });
      savedIds = saved.map(s => s.jobId);
    }

    res.json({
      jobs: jobs.map(j => ({ ...j, saved: savedIds.includes(j.id) })),
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / parseInt(limit)),
    });
  } catch (e) { next(e); }
}

async function getById(req, res, next) {
  try {
    const job = await prisma.job.findUnique({ where: { id: req.params.id } });
    if (!job) return res.status(404).json({ error: "Job no encontrado" });
    let saved = false;
    if (req.user) {
      const s = await prisma.savedJob.findUnique({ where: { userId_jobId: { userId: req.user.id, jobId: job.id } } });
      saved = !!s;
    }
    res.json({ ...job, saved });
  } catch (e) { next(e); }
}

async function toggleSave(req, res, next) {
  try {
    const existing = await prisma.savedJob.findUnique({ where: { userId_jobId: { userId: req.user.id, jobId: req.params.jobId } } });
    if (existing) {
      await prisma.savedJob.delete({ where: { id: existing.id } });
      res.json({ saved: false });
    } else {
      await prisma.savedJob.create({ data: { userId: req.user.id, jobId: req.params.jobId } });
      res.json({ saved: true });
    }
  } catch (e) { next(e); }
}

async function getSaved(req, res, next) {
  try {
    const saved = await prisma.savedJob.findMany({ where: { userId: req.user.id }, include: { job: true }, orderBy: { createdAt: "desc" } });
    res.json(saved.map(s => ({ ...s.job, saved: true })));
  } catch (e) { next(e); }
}

module.exports = { getAll, getById, toggleSave, getSaved };
