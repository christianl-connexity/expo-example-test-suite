/**
 * Fake authentication API.
 *
 * There is no real backend: `login` resolves after a short simulated
 * network delay and accepts exactly one credential pair. This keeps
 * every test run deterministic.
 */

export const VALID_USERNAME = 'admin';
export const VALID_PASSWORD = 'password123';

const SIMULATED_NETWORK_DELAY_MS = 500;

export type LoginResult =
  | { success: true; user: { username: string } }
  | { success: false; status: number; error: string };

/**
 * Client-side validation, runs before the "network" call.
 * Returns an error message, or null when the input is submittable.
 */
export function validateCredentials(username: string, password: string): string | null {
  if (username.trim().length === 0) {
    return 'Username is required';
  }
  if (password.trim().length === 0) {
    return 'Password is required';
  }
  return null;
}

/**
 * Simulates a login API call. Resolves with a 401-style failure for
 * anything other than the one valid credential pair.
 */
export async function login(username: string, password: string): Promise<LoginResult> {
  await delay(SIMULATED_NETWORK_DELAY_MS);

  if (username === VALID_USERNAME && password === VALID_PASSWORD) {
    return { success: true, user: { username } };
  }

  return { success: false, status: 401, error: 'Invalid username or password' };
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
