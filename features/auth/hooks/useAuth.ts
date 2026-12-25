"use client";
import { authService } from "@/services/api/auth.service";
import { IRootState } from "@/store";
import { useState } from "react";
import { useSelector } from "react-redux";

const useAuth = () => {
  const authState = useSelector((state: IRootState) => state.auth);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const logout = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await authService.LogOut();
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    user: authState.user,
    isAuthenticated: authState.isAuthenticated,
    isLoading,
    error,
    logout,
  };
};

export default useAuth;
