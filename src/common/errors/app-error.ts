export interface AppErrorOptions {
  statusCode: number;
  code: string;
  message: string;
  details?: Record<string, unknown> | null;
  headers?: Record<string, string>;
}

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly details: Record<string, unknown> | null;
  public readonly headers?: Record<string, string>;

  constructor({ statusCode, code, message, details = null, headers }: AppErrorOptions) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
    this.headers = headers;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}
