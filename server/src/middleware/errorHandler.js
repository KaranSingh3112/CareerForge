import authHandler from "./authHandler.js";

function errorHandler(error, req, res, next) {
  if (error.name === "MulterError") {
    const status = error.code === "LIMIT_FILE_SIZE" ? 413 : 400;
    return res.status(status).json({ message: error.message });
  }

  if (error.status === 415) {
    return res.status(415).json({ message: error.message });
  }

  return authHandler(error, req, res, next);
}

export default errorHandler;