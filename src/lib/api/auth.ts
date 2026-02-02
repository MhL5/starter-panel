import { apiPost, setAuthToken, clearAuthToken } from "./client";

export type User = {
  id: number;
  name: string;
  email: string;
  created_at: string;
  updated_at: string;
};

export type AuthResponse = {
  user: User;
  token: string;
};

export type MagicLinkResponse = {
  message: string;
  email: string;
};

export type VerifyCodeResponse = {
  user: User;
  token: string;
};

/**
 * Request a magic link / verification code
 */
export async function requestMagicLink(
  email: string
): Promise<MagicLinkResponse> {
  return apiPost<MagicLinkResponse>("/auth/magic-link", { email });
}

/**
 * Verify the 6-digit code sent via email
 */
export async function verifyCode(
  email: string,
  code: string
): Promise<VerifyCodeResponse> {
  const response = await apiPost<VerifyCodeResponse>("/auth/verify-code", {
    email,
    code,
  });

  if (response.token) {
    setAuthToken(response.token);
  }

  return response;
}

/**
 * Logout the current user
 */
export async function logout(): Promise<void> {
  try {
    await apiPost("/auth/logout");
  } finally {
    clearAuthToken();
  }
}

/**
 * Get the current authenticated user
 */
export async function getCurrentUser(): Promise<User | null> {
  try {
    const response = await apiPost<{ user: User }>("/auth/user");
    return response.user;
  } catch {
    return null;
  }
}

/**
 * Check if an email already exists in the system
 */
export async function checkEmailExists(
  email: string
): Promise<{ exists: boolean; name?: string }> {
  return apiPost<{ exists: boolean; name?: string }>("/auth/check-email", {
    email,
  });
}
