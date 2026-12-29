class AppError extends Error {
  constructor(message, status = 500, isSafe = true) {
    super(message);
    this.name = this.constructor.name;
    this.status = status;
    this.isSafe = isSafe;
  }
}

const handleError = (err, req, res, next) => {
  const isBadJson =
    err instanceof SyntaxError && err.status === 400 && "body" in err;
  const status = isBadJson ? 400 : err?.status || 500;
  const isSafe = isBadJson || Boolean(err?.isSafe);

  console.error(
    JSON.stringify({
      method: req.method,
      url: req.originalUrl,
      status,
      //   code: isBadJson ? "INVALID_JSON" : err?.code || "INTERNAL_ERROR",
      message: err?.message,
    }),
  );

  if (res.headersSent) return;

  res.status(status).json({
    error: {
      //   code: isBadJson ? "INVALID_JSON" : err?.code || "INTERNAL_ERROR",
      message: isSafe ? err.message : "Something went wrong",
    },
  });
};

export { AppError, handleError };
