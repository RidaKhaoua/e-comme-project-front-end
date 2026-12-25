import { apiClient } from "./axios.config";

export const authService = {
  LogOut: async (): Promise<void> => {
    try {
      await apiClient.post("/auth/logout");
    } catch (error) {
      console.log(error);
    }
  },
  refreshToken: async (refreshToken: string): Promise<string | null> => {
    try {
      const response = await apiClient.post<{ accessToken: string }>(
        "/auth/refresh",
        { refreshToken },
      );
      return response.data.accessToken;
    } catch (error) {
      console.log("Token refresh field", error);
      return null;
    }
  },
};
