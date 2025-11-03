module.exports = (err, req, res, next) => {
  console.error(err.stack); // Menampilkan detail error di terminal (debugging)
  res.status(500).json({
    success: false,
    message: 'Server error'
  });
};
