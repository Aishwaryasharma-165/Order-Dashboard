export interface ApiError {
  message: string;
  status?: number;
}

export function toApiError(err: unknown): ApiError {
  if (err instanceof Error) {
    return { message: err.message };
  }
  return { message: 'An unexpected error occurred.' };
}