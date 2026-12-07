import { createAuthClient } from "better-auth/react";
import { clearToken } from "./api"; // Import clearToken

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_APP_URL,
});

export const { signIn, signUp, useSession } = authClient;

// Custom signOut function
export const signOut = async () => {
  await authClient.signOut();
  clearToken(); // Clear cached JWT token on logout
};