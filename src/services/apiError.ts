import axios from 'axios';

export const getHttpStatus = (error: unknown) =>
  axios.isAxiosError(error) ? error.response?.status : undefined;

export const getApiErrorMessages = (error: unknown): string[] => {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message;
    if (Array.isArray(message)) {
      return message.map(String);
    }
    if (typeof message === 'string' && message.length > 0) {
      return [message];
    }
  }

  if (error instanceof Error && error.message) {
    return [error.message];
  }

  return ['Ocurrió un error inesperado. Probá más tarde.'];
};
