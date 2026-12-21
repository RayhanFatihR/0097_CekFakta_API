const requireFields = (fields = []) => (req, res, next) => {
  const missing = fields.filter((field) => {
    const val = req.body?.[field];
    return val === undefined || val === null || String(val).trim() === '';
  });

  if (missing.length > 0) {
    return res.status(400).json({
      success: false,
      message: `Field wajib belum diisi: ${missing.join(', ')}`,
    });
  }
  next();
};

module.exports = { requireFields };