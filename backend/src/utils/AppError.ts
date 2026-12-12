
class AppError extends Error {
  public statusCode: number;
  public isOperational: boolean;

  constructor(
    message: string,
    statusCode: number,
    isOperational = true
  ) {
    super(message);

    this.name = "AppError";
    this.statusCode = statusCode;
    this.isOperational = isOperational;

    // Set the correct prototype chain
    Object.setPrototypeOf(this, new.target.prototype);

    // Capture the stack trace
    Error.captureStackTrace(this, this.constructor);
  }
}

export default AppError;
