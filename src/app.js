import express from 'express';

const app = express();
const PORT = 3000;

class AppError extends Error {
  constructor(status, code, message, details = null) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

app.get('/api/products/:id', (req, res) => {
  const rawId = req.params.id;
  const id = Number(rawId);

  if (Number.isNaN(id)) {
    throw new AppError(400, 'INVALID_ID', 'ID raqam bolishi kerak', { id: rawId });
  }

  if (id !== 10) {
    throw new AppError(404, 'NOT_FOUND', 'Mahsulot topilmadi', { id });
  }

  return res.status(200).json({
    data: { id: 10, name: 'Telefon' },
  });
});

app.use((err, req, res, next) => {
  const status = err.status || 500;
  const code = err.code || 'INTERNAL_SERVER_ERROR';
  const message = err.message || 'Server xatosi';
  const details = err.details ?? null;

  return res.status(status).json({
    status,
    code,
    message,
    details,
  });
});

app.listen(PORT, () => {
  console.log(`Server http://localhost:${PORT} da ishlayapti`);
});