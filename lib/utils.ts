export { cn } from "cn"

import axios from 'axios';

export function handleApiError(error: unknown): string {
  if (axios.isAxiosError(error)) {
    // Backend did not respond
    if (!error.response) {
      return 'Unable to connect to the server.';
    }

    // Get message from backend
    const message = error.response.data?.message;

    if (typeof message === 'string') {
      return message;
    }
  }

  return 'An unexpected error occurred.';
}