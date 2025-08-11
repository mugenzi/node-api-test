export default function errorHandler(err, req, res, _next) {
  const status = err.message === 'NOT_FOUND' ? 404 : 500;
  res.status(status).json({ message: err.message || 'Internal Server Error' });
}
