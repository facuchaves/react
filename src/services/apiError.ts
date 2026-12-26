import axios from 'axios';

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

  return ['An unexpected error ocurrs ... Try it later.'];
};
