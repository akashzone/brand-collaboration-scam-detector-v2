
import {
  Request,
  Response,
  NextFunction,
  ErrorRequestHandler,
} from "express";

import AppError from "../utils/AppError.js";
import { env } from "../config/env.js";

const errorHandler: ErrorRequestHandler = (
  err: Error & { type?: string },
  _req: Request,
  res: Response,
  next: NextFunction
): void => {
  // If the response has already started, let Express's default handler close it
  if (res.headersSent) {
    return next(err);
  }

  let statusCode = 500;
  let message = "Internal Server Error";
  let shouldLog = true;

  // Handle malformed JSON from express.json() (client mistake, no need to log)
  if (err.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Invalid JSON payload";
    shouldLog = false;
  }

  // Handle our custom application errors
  else if (err instanceof AppError) {
    statusCode = err.statusCode;

    if (err.isOperational) {
      message = err.message;
      shouldLog = false;
    }
  }

  // Log unexpected errors only
  if (shouldLog) {
    console.error("Unexpected Error:", err);
  }

  res.status(statusCode).json({
    success: false,
    error: {
      message,
      statusCode,
      ...(env.NODE_ENV === "development" && {
        stack: err.stack,
      }),
    },
  });
};

export default errorHandler;
